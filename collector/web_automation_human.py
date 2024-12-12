import asyncio
import random
import time
from os import makedirs
from os.path import join
from typing import List

import utils.consts as consts
from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright
from scrapy.http import HtmlResponse
from scrapy.selector import Selector
from utils.cookies import load_cookies, save_cookies
from utils.error_handler import AgentException
from utils.file_utils import sanitize_filename
from utils.rrweb import inject_rrweb_script, save_rrweb_events_to_file
from web_automation_base import WebAutomationBase

from utils import logger


class WebAutomationHuman(WebAutomationBase):
    def __init__(
        self,
        site: str,
        task: str,
        darkpattern_category: str,
        site_category: str,
        agent_method: str,
        simulate_ios: bool,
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
        self.simulate_ios = simulate_ios
        self.has_adblocker = has_adblocker
        self.use_cookies = use_cookies

    async def __call__(self) -> None:
        try:
            # Ensure the order of calling these methods is appropriate
            await self.write_task()
            await self.setup_browser()
            await self.start_cdp_recording()
            await self.setup_db()
            await self.initialize_event_capture()
            await self.open_site(self.original_site)
            await self.scrape_with_scrapy(0, self.original_site)
        except AgentException as e:
            logger.error(f"Agent error during initialization: {e}")
            raise
        except Exception as e:
            logger.error(f"Unexpected error during initialization: {e}")
            raise

    async def setup_browser(self):
        try:
            self.playwright = await async_playwright().start()

            args = [
                "--no-sandbox",
                "--disable-setuid-sandbox",
            ]
            user_agent = random.choice(consts.user_agent_strings)

            self.browser = await self.playwright.chromium.launch_persistent_context(
                user_data_dir=self.user_data_dir,
                headless=False,
                args=args,
                # record_video_dir=self.video_dir,  # This method does not work due to https://github.com/microsoft/playwright/issues/14813
                user_agent=user_agent,
            )

            self.context = self.browser
            self.page = self.browser.pages[0]

            # Add event listener for context close to handle manual closure
            self.context.on("close", lambda: asyncio.create_task(self.on_context_close()))

        except Exception as e:
            await self.close_browser()
            logger.error(f"Error during browser setup: {e}")
            raise

    async def on_context_close(self):
        """
        Callback invoked when the browser context is closed.
        Ensures that close_browser is called to perform cleanup and save recordings.
        """
        logger.info("Browser context closed manually.")
        await self.close_browser()

    async def close_browser(self):
        await self.stop_cdp_recording()  # TODO There is no guarantee that the browser hasn't already closed
        try:
            if self.context:
                await self.context.close()
            if self.browser:
                await self.browser.close()
            if self.playwright:
                await self.playwright.stop()
            logger.info("Browser closed.")
        except Exception as e:
            logger.error(f"Error while closing the browser: {e}")


    def create_agent_specific_directories(self) -> None:
        """Create directories specific to the agent method."""
        timestamp = time.strftime("%Y%m%d-%H%M%S")
        self.user_data_dir = join(self.db_directory_path, f"user_data_{timestamp}")
        self.cookies_dir = join(self.db_directory_path, "../cookies")

        directories = [self.user_data_dir, self.cookies_dir]

        for directory in directories:
            makedirs(directory, exist_ok=True)

    def set_agent_specific_db_path(self) -> None:
        self.db_directory_path = join(self.db_directory_path, "db/human")

    def get_tasks(self, stop_flag: List[bool]):
        return [
            save_rrweb_events_to_file(stop_flag, self.db_directory_path, self.page),
            self.monitor_page_loads(stop_flag),
            self.save_xpaths_to_db(stop_flag),
        ]

    async def initialize_event_capture(self):
        """Initialize event capture by injecting JavaScript and exposing functions."""
        await self.database_manager.inject_javascript(self.context)
        await self.database_manager.expose_functions(self.context, self.ClickedElement)

    async def monitor_page_loads(self, stop_flag: List[bool]) -> None:
        current_url = self.page.url
        page_counter = 1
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
                    if self.use_cookies:  # TODO This may not be the best place to save cookies since it can only happen after the first page is traversed to
                        await save_cookies(
                            self.browser,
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
            with open(html_filename, "w", encoding="utf-8") as f:
                f.write(page_html)
            logger.debug(f"HTML content saved to {html_filename}")
        except PlaywrightTimeoutError:
            logger.warning(f"Timeout during scraping process for {current_url}.")
        except Exception as e:
            logger.error(f"Failed to scrape page content: {e}")
            raise

    async def open_site(self, site: str) -> None:
        try:
            # Ensure the URL has a scheme
            if not site.startswith(("http://", "https://")):
                site = "http://" + site

            if self.use_cookies:
                sanitized_site = sanitize_filename(site)
                await load_cookies(
                    self.browser, sanitized_site, self.page.context, self.cookies_dir
                )
            await self.page.goto(site)
            self.initial_url = self.page.url  # Capture the initial URL
        except PlaywrightTimeoutError:
            logger.warning(f"Timeout while loading the site: {site}")
        except Exception as e:
            logger.error(f"Failed to open site {site}: {e}")
            raise
