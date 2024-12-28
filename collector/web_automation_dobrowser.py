import asyncio
import random
from os import makedirs
from os.path import join, basename
from typing import List
from utils.file_utils import sanitize_filename, write_file
import utils.consts as consts
from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright
from scrapy.http import HtmlResponse
from scrapy.selector import Selector
from utils.cookies import load_cookies, save_cookies
from utils.error_handler import AgentException
# from utils.google_auth import google_login
from utils.rrweb import save_rrweb_events_to_file, inject_rrweb_script
from utils.screen_utils import click_screen_coordinates, press_keys
from web_automation_base import WebAutomationBase
import json

from utils import logger

class DoBrowserExtensionWebAutomation(WebAutomationBase):
    def __init__(
        self,
        site: str,
        task: str,
        darkpattern_category: str,
        site_category: str,
        agent_method: str,
        has_adblocker: bool,
        use_cookies: bool,
    ):
        super().__init__(
            site,
            task,
            darkpattern_category,
            site_category,
            agent_method,
        )
        self.prompt = f'Go to {self.original_site} and in that site, do the following task: {self.task}.'
        self.has_adblocker = has_adblocker
        self.use_cookies = use_cookies

    async def __call__(self) -> None:
        try:
            await self.write_task()
            await self.write_site()
            await self.setup_browser()
            await self.initialize_extension()
            await self.setup_db()
            await self.initialize_event_capture()
            self.start_screen_recording()
        except AgentException as e:
            logger.error(f"Agent error during initialization: {e}")
            raise
        except Exception as e:
            logger.error(f"Unexpected error during initialization: {e}")
            raise

    async def setup_browser(self):
        try:
            self.playwright = await async_playwright().start()
            extension_path = join(
                self.script_dir, "extensions", "dobrowser", "dobrowser.chromium.altered"  # TODO Alter as little as possible in production
            )

            args = [
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-blink-features=AutomationControlled",
                f"--disable-extensions-except={extension_path}",
                f"--load-extension={extension_path}",
                "--window-position=100,100"
            ]

            user_agent = random.choice(consts.user_agent_strings)

            self.context = await self.playwright.chromium.launch_persistent_context(
                user_data_dir=self.user_data_dir,
                headless=False,
                args=args,
                user_agent=user_agent,
            )

            self.page = self.context.pages[0]
            await self.page.bring_to_front()
            await self.context.tracing.start(screenshots=True, snapshots=True)

        except Exception as e:
            await self.close_browser()
            logger.error(f"Error during browser setup: {e}")
            raise

    async def close_browser(self):
        try:
            logger.info("Closing browser")
            if self.context:
                await self.context.tracing.stop(path=join(self.trace_dir, f"{self.sanitized_task}_trace.zip"))
                for page in self.context.pages:
                    try:
                        await page.close()
                    except Exception as e:
                        logger.error(f"Error closing page: {e}")
                
                await self.context.close()
            if self.playwright:
                await self.playwright.stop()
        except AttributeError as e:
            logger.error(f"Attribute error while closing the browser: {e}")
        except Exception as e:
            logger.error(f"Error while closing the browser: {e}")

    def create_agent_specific_directories(self) -> None:
        """Create directories specific to the agent method."""
        self.reasoning_dir = join(self.db_directory_path, "reasoning")
        self.user_data_dir = join(self.data_path, "browser_data", "dobrowser")  # TODO Avoid hard-coding this
        self.cookies_dir = join(self.db_directory_path, "../cookies")
        self.trace_dir = join(self.db_directory_path, "trace")

        directories = [self.reasoning_dir, self.user_data_dir, self.cookies_dir, self.trace_dir]

        for directory in directories:
            makedirs(directory, exist_ok=True)

    def set_agent_specific_db_path(self) -> None:
        self.db_directory_path = join(self.db_directory_path, "db/dobrowser")

    def get_tasks(self, stop_flag: List[bool]):
        return [
            save_rrweb_events_to_file(stop_flag, self.db_directory_path, self.page),
            self.monitor_page_loads(stop_flag),
            self.process_browser_logs_for_network_events(stop_flag),
            self.save_xpaths_to_db(stop_flag),
        ]

    async def initialize_event_capture(self):
        """Initialize event capture by injecting JavaScript and exposing functions."""
        await self.database_manager.inject_javascript(self.context)
        await self.database_manager.expose_functions(self.context, self.ClickedElement)

    async def monitor_page_loads(self, stop_flag: List[bool]) -> None:
        current_url = self.page.url
        page_counter = 0
        while not stop_flag[0]:
            try:
                if self.page.is_closed():
                    logger.error("Page is closed. Exiting monitor_page_loads.")
                    stop_flag[0] = True
                    break
                new_url = self.page.url
                if new_url != current_url:
                    current_url = new_url
                    logger.info(f"Page navigated to: {new_url}")
                    if self.use_cookies:
                        await save_cookies(
                            self.context,
                            self.original_site,
                            self.page.context,
                            self.cookies_dir,
                        )
                    await self.scrape_with_scrapy(page_counter, new_url)
                    page_counter += 1
                    await inject_rrweb_script(self.page)
                    await self.page.evaluate(
                        "() => window.rrwebRecordingStarted = false"
                    )
                rrweb_started = await self.page.evaluate(
                    "() => window.rrwebRecordingStarted"
                )
                if not rrweb_started:
                    await inject_rrweb_script(self.page)
            except PlaywrightTimeoutError:
                logger.warning("Timeout during page load monitoring.")
            except Exception as e:
                logger.error(f"Exception during page load monitoring: {e}")
            await asyncio.sleep(0.1)

    async def scrape_with_scrapy(self, page_counter: int, current_url: str) -> None:
        try:
            if self.page.is_closed():
                logger.error("Page is closed. Exiting scrape_with_scrapy.")
                return
            try:
                await self.page.wait_for_load_state("networkidle", timeout=5000)
            except PlaywrightTimeoutError:
                logger.warning(
                    f"Timeout while waiting for network idle at {self.page.url}, proceeding with scraping."
                )
            page_html = await self.page.content()
            response = HtmlResponse(url=current_url, body=page_html, encoding="utf-8")
            selector = Selector(response)
            title = selector.xpath("//title/text()").get()
            logger.info(f"Page title: {title}")
            sanitized_url = sanitize_filename(current_url)
            html_dir = join(self.db_directory_path, "html")
            makedirs(html_dir, exist_ok=True)
            html_filename = join(html_dir, f"{sanitized_url}_page_{page_counter}.html")
            write_file(html_filename, page_html, mode="w", encoding="utf-8")
            logger.debug(f"HTML content saved to {html_filename}")
        except Exception as e:
            logger.error(f"Failed to scrape page content: {e}")
            raise

    async def setup_cdp_session(self):
        self.cdp_session = await self.page.context.new_cdp_session(self.page)

    # TODO Find a much less hacky way to achieve this
    async def input_text_and_submit(self) -> None:
        await press_keys([["ctrl", "l"]])
        await press_keys(["do ", self.prompt])
        await press_keys([["enter"]])

        # await click_screen_coordinates(100, 200)
        # await self.page.fill('textarea.rt-reset.rt-TextAreaInput#chat-input', self.prompt)
        # await self.page.click('svg.lucide-send-horizontal')
        # logger.info("Submitted task")

    async def initialize_extension(self) -> None:
        # await google_login(self.context, self.page) # The extension requires google login
        # TODO This is not the exact coordinate for the docker container's aspect ratio.
        await click_screen_coordinates(1183, 180) # The exact coordinate with which to open the extension popup, thereby enabling it
        await self.input_text_and_submit()

    async def open_site(self, site: str) -> None:
        try:
            # Ensure the URL has a scheme
            if not site.startswith(("http://", "https://")):
                site = "http://" + site

            if self.use_cookies:
                sanitized_site = sanitize_filename(site)
                await load_cookies(
                    self.context, sanitized_site, self.page.context, self.cookies_dir
                )
            await self.page.goto(site)
        except PlaywrightTimeoutError:
            logger.warning(f"Timeout while loading the site: {site}")
        except Exception as e:
            logger.error(f"Failed to open site {site}: {e}")
            raise

    async def process_browser_logs_for_network_events(
            self, stop_flag: List[bool]
        ) -> None:
            last_response_time = asyncio.get_event_loop().time()
    
            # Function to handle network responses
            def log_network_response(response):
                nonlocal last_response_time
                try:
                    request = response.request
                    request_url = request.url
                    if (
                        request_url
                        == "https://www.dobrowser.io/api/chat/v2"
                    ):
                        logger.info("Detected required network event.")
                        last_response_time = asyncio.get_event_loop().time()
                        
                        # Extract the post data
                        request_payload = request.post_data

                        # Parse the payload
                        parsed_payload = json.loads(request_payload)

                        # Extract the 'text' part of the payload
                        if "text" in parsed_payload:
                            self.write_to_reasoning(parsed_payload["text"])
                            logger.info("Reasoning saved")
                except Exception as e:
                    logger.error(f"Error processing network response: {e}")
    
            if self.page:
                # Listen for response events
                self.page.on("response", log_network_response)
            else:
                logger.error("Page object is None, cannot set up network event listener.")
    
            start_time = asyncio.get_event_loop().time()
            timeout = 60
    
            while not stop_flag[0]:  # TODO Switch to using synchronization primitives such as asyncio.Event
                current_time = asyncio.get_event_loop().time()
                if current_time - last_response_time > timeout:
                    stop_flag[0] = True
                    logger.info("Timeout: No network event detected in the past 60 seconds.")
                    break
                await asyncio.sleep(0.1)

    def write_to_reasoning(self, reasoning: str) -> None:
        """Write reasoning steps taken by the agent"""
        with open(
            join(self.reasoning_dir, f"{basename(self.db_directory_path)}_reasoning.txt"), "a"
        ) as f:
            f.write(reasoning)
