import asyncio
import json
import random
import time
from os import getenv, makedirs
from os.path import basename, dirname, join, realpath
from pathlib import Path
from typing import List
from urllib.parse import urlparse

from db_model import create_clicked_element_class
from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright
from scrapy.http import HtmlResponse
from scrapy.selector import Selector
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import create_async_engine
from utils.cookies import load_cookies, save_cookies
from utils.database import XPathDatabaseManager
from utils.error_handler import AgentException
from utils.file_utils import (get_new_db_path, sanitize, sanitize_filename,
                              shorten_url)
from utils.rrweb import inject_rrweb_script

from utils import logger


class WebAutomation:
    def __init__(
        self,
        text: str,
        site: str,
        task: str,
        synthetic_real_site: str,
        has_adblocker: bool,
        site_category: str,
        darkpattern_category: str,
        analyze_crawled_files_with_vlm: bool,
        simulate_ios: bool,
        use_cookies: bool,
        agent_method: str,
    ) -> None:
        self.text = text
        self.original_site = site
        parsed_url = urlparse(self.original_site)
        self.domain = parsed_url.netloc
        self.sanitized_domain = sanitize(self.domain)

        if len(site) > 100:
            site = shorten_url(self.original_site)
        self.site = sanitize(site)
        self.task = task
        self.has_adblocker = has_adblocker
        self.script_dir = dirname(realpath(__file__))
        self.db_path = join(self.script_dir, "../" * 3, "data")
        self.synthetic_real_site = synthetic_real_site
        self.agent_method = agent_method
        self.seen_requests = set()
        self.analyze_crawled_files_with_vlm = analyze_crawled_files_with_vlm
        self.simulate_ios = simulate_ios
        self.use_cookies = use_cookies
        self.playwright = None
        self.browser = None
        self.context = None
        self.page = None
        self.initialize_core_attributes()
        self.set_db_paths(darkpattern_category, site_category)
        self.create_directories()
        self.initialize_db()
        with open(
            join(self.db_path, f"{basename(self.db_path)}_task.txt"), "w"
        ) as f:  # TODO MultiOn
            f.write(task)

    def initialize_core_attributes(self):
        """Initialize core attributes"""
        if self.synthetic_real_site:
            self.site = sanitize(self.synthetic_real_site)
            self.db_path = join(self.db_path, "synthetic")
        else:
            self.db_path = join(self.db_path, "real")

        self.db_path = join(self.db_path, "db/multion")

    def set_db_paths(self, darkpattern_category: str, site_category: str):
        """Set up database paths based on conditions"""
        if darkpattern_category:
            self.db_path = join(self.db_path, darkpattern_category)
        elif self.has_adblocker:
            self.db_path = join(self.db_path, "adblocked")
        else:
            self.db_path = join(self.db_path, "ground-truth")

        if site_category:
            self.db_path = join(self.db_path, site_category)

        self.db_path = join(self.db_path, self.site, self.site)

    def initialize_db(self):
        """Initialize the database engine"""
        try:
            self.engine = create_async_engine(
                f"sqlite+aiosqlite:///{self.db_path}/{basename(self.db_path)}.db"
            )
            self.database_manager = XPathDatabaseManager(self.engine)
        except SQLAlchemyError as e:
            logger.error(
                f"An SQLAlchemy error occurred while initializing the database: {e}"
            )
            raise
        except OSError as e:
            logger.error(f"An OS error occurred while initializing the database: {e}")
            raise
        except Exception as e:
            logger.error(
                f"An unexpected error occurred while initializing the database: {e}"
            )
            raise

    async def input_text_and_submit(self) -> None:
        if self.page:
            await self.page.fill(".TextArea", self.text)
            await self.page.click('button[type="submit"]')
            logger.info("Submitted task to MultiOn")
        else:
            logger.error(
                "Cannot input text and submit because the browser is not active."
            )

    async def initialize_extension(self) -> None:
        email = getenv("MULTION_EMAIL")
        password = getenv("MULTION_PASSWORD")

        await self.open_site(
            "https://platform.multion.ai/login?callbackUrl=https%3A%2F%2Fplatform.multion.ai%2Fbeta"
        )

        if not email or not password:
            logger.error("MULTION_EMAIL and MULTION_PASSWORD must be set in .env file.")
            await self.close_browser()
            raise AgentException("Missing login credentials")

        try:
            await self.page.wait_for_selector('input[type="email"]', timeout=5000)
            await self.page.fill('input[type="email"]', email)
            await self.page.fill('input[type="password"]', password)
            await self.page.click("#submit")
        except PlaywrightTimeoutError:
            logger.warning("Timeout during login, possibly already logged in.")
        except Exception as e:
            logger.error(f"Error during login process: {e}")
            raise AgentException("Login failed")

        retry_attempts = 3
        for attempt in range(retry_attempts):
            try:
                close_button = await self.page.wait_for_selector(
                    "#radix-\:r0\: > button > svg", timeout=5000
                )
                await close_button.click()
                break
            except PlaywrightTimeoutError:
                if attempt < retry_attempts - 1:
                    logger.info(
                        f"No popup to close, retrying... ({attempt + 1}/{retry_attempts})"
                    )
                else:
                    logger.info("No popup to close after multiple attempts.")

        await asyncio.sleep(1)
        await self.input_text_and_submit()

    async def setup_db(self):
        # Create ClickedElement and initialize the database before setting up the browser
        self.ClickedElement = await create_clicked_element_class(
            sanitize(self.task), self.engine
        )
        await self.database_manager.initialize_database(self.ClickedElement)

    async def initialize(self) -> None:
        try:
            if self.agent_method == "human":
                await self.setup_db()
                await self.setup_browser()
                await self.initialize_event_capture()
                await self.open_site(self.original_site)
                await self.scrape_with_scrapy(0, self.original_site)
            elif self.agent_method == "multion_extension":
                await self.setup_browser()
                if self.simulate_ios:
                    raise AgentException("Cannot use extension during IOS simulation")
                await self.initialize_extension()
                await self.setup_db()
                await self.initialize_event_capture()
            elif self.agent_method == "skyvern":
                await self.setup_browser()
                await self.setup_db()
                await self.initialize_event_capture()
                await self.open_site(self.original_site)
                await self.scrape_with_scrapy(0, self.original_site)
            else:
                raise AgentException(f"Unknown agent method: {self.agent_method}")
        except AgentException as e:
            logger.error(f"Agent error during initialization: {e}")
            raise
        except Exception as e:
            logger.error(f"Unexpected error during initialization: {e}")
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
        except PlaywrightTimeoutError:
            logger.warning(f"Timeout while loading the site: {site}")
        except Exception as e:
            logger.error(f"Failed to open site {site}: {e}")
            raise

    def create_directories(self):
        """Create necessary directories for database and crawls"""
        self.db_path = get_new_db_path(self.db_path)
        self.crawls_dir = join(self.db_path, "crawls")
        self.video_dir = join(self.db_path, "video")
        self.comparison_dir = join(self.db_path, "comparison")
        self.screenshots_taken_at_crawl_time_dir = join(
            self.db_path, "screenshots_taken_at_crawl_time"
        )
        self.reasoning_dir = join(self.db_path, "reasoning")
        if self.agent_method == "multion_extension":
            makedirs(self.reasoning_dir, exist_ok=True)
        self.cookies_dir = join(self.db_path, "../cookies")
        # Create a timestamped user data directory
        timestamp = time.strftime("%Y%m%d-%H%M%S")
        self.user_data_dir = join(self.db_path, f"user_data_{timestamp}")

        makedirs(self.video_dir, exist_ok=True)
        makedirs(dirname(self.db_path), exist_ok=True)
        makedirs(self.crawls_dir, exist_ok=True)
        makedirs(self.screenshots_taken_at_crawl_time_dir, exist_ok=True)
        makedirs(self.cookies_dir, exist_ok=True)
        makedirs(self.user_data_dir, exist_ok=True)
        if self.analyze_crawled_files_with_vlm:
            makedirs(self.comparison_dir, exist_ok=True)

    async def setup_browser(self):
        try:
            self.playwright = await async_playwright().start()

            if self.agent_method == "skyvern":
                # Connect to the existing Chromium browser via CDP
                cdp_endpoint = "http://localhost:9222"  # Ensure this matches the port used by Skyvern
                self.browser = await self.playwright.chromium.connect_over_cdp(
                    cdp_endpoint
                )
                logger.info(f"Connected to browser via CDP at {cdp_endpoint}")

                # Retrieve existing browser contexts
                contexts = self.browser.contexts
                if contexts:
                    self.context = contexts[0]
                    logger.info("Using existing browser context.")
                else:
                    # Create a new browser context if none exist
                    self.context = await self.browser.new_context()
                    logger.info("Created a new browser context.")

                # Retrieve existing pages
                pages = self.context.pages
                if pages:
                    self.page = pages[0]
                    logger.info("Using existing page.")
                else:
                    # Open a new page if no pages are open
                    self.page = await self.context.new_page()
                    logger.info("Opened a new page.")
            elif self.simulate_ios:
                # Existing code for iOS simulation
                iPhone12 = self.playwright.devices["iPhone 12"]
                self.browser = await self.playwright.webkit.launch(headless=False)
                self.context = await self.browser.new_context(
                    **iPhone12,
                    ignore_https_errors=True,
                    record_video_dir=self.video_dir,
                )
                await self.initialize_event_capture()
                self.page = await self.context.new_page()
            else:
                # Existing code for other agent methods
                extension_path = join(
                    self.script_dir, "extensions", "multion", "multion.chromium"
                )

                args = ["--no-sandbox", "--disable-setuid-sandbox"]

                if self.agent_method == "multion_extension":
                    args = [
                        f"--disable-extensions-except={extension_path}",
                        f"--load-extension={extension_path}",
                        *args,
                    ]

                user_data_dir = self.user_data_dir

                # Launch the browser with persistent context, custom user agent, and video recording
                user_agent_strings = [
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.2227.0 Safari/537.36",
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36",
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/109.0.3497.92 Safari/537.36",
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36",
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36",
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36",
                    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36",
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Safari/605.1.15",
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 13_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.1 Safari/605.1.15",
                ]

                user_agent = random.choice(user_agent_strings)

                self.browser = await self.playwright.chromium.launch_persistent_context(
                    user_data_dir=user_data_dir,
                    headless=False,
                    args=args,
                    record_video_dir=self.video_dir,
                    user_agent=user_agent,
                )

                crawl_js_path = join(
                    self.script_dir,
                    "multion-artifacts",
                    "crawler",
                    "dist",
                    "crawler.js",
                )
                await self.init_processor(self.browser, crawl_js_path)

                self.browser.on(
                    "page",
                    lambda page: asyncio.create_task(self.close_extra_pages(page)),
                )

                self.context = self.browser
                self.page = self.browser.pages[0]

        except Exception as e:
            await self.close_browser()
            logger.error(f"Error during browser setup: {e}")
            raise

    async def initialize_event_capture(self):
        """Initialize event capture by injecting JavaScript and exposing functions."""
        await self.database_manager.inject_javascript(self.context)
        await self.database_manager.expose_functions(self.context, self.ClickedElement)

    async def close_extra_pages(self, page):
        """Close any newly opened page that is not needed."""
        try:
            # Delay to allow page URL to load and check if it's a popup/extra page
            await page.wait_for_load_state()
            if page.url != self.page.url:  # If the new page is not the main one
                logger.info(f"Closing extra page with URL: {page.url}")
                await page.close()
        except Exception as e:
            logger.error(f"Failed to close extra page: {e}")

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

    async def init_processor(self, context, crawl_js_path):
        """Inject the crawler.js script into the browser context."""
        # Ensure the file exists before adding it
        assert Path(crawl_js_path).exists(), "Crawl JS path does not exist."
        logger.debug(f"Adding init script: {crawl_js_path}")
        # Inject the script in the context so it's available for all pages
        await context.add_init_script(path=crawl_js_path)

    async def scrape_with_scrapy(self, page_counter: int, current_url: str) -> None:
        try:
            if "multion" in current_url:
                logger.info("Current URL is a multion site")
                return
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
            html_dir = join(self.db_path, "html")
            makedirs(html_dir, exist_ok=True)
            html_filename = join(html_dir, f"{sanitized_url}_page_{page_counter}.html")
            with open(html_filename, "w", encoding="utf-8") as f:
                f.write(page_html)
            logger.debug(f"HTML content saved to {html_filename}")
            await run_crawler(
                self.page,
                html_filename,
                self.crawls_dir,
                self.screenshots_taken_at_crawl_time_dir,
            )
        except PlaywrightTimeoutError:
            logger.warning(f"Timeout during scraping process for {current_url}.")
        except Exception as e:
            logger.error(f"Failed to scrape page content: {e}")
            raise

    def write_to_reasoning(self, reasoning: str) -> None:
        """Write reasoning steps taken by the agent"""
        with open(
            join(self.reasoning_dir, f"{basename(self.db_path)}_reasoning.txt"), "a"
        ) as f:
            f.write(reasoning)

    async def process_browser_logs_for_network_events(
        self, stop_flag: List[bool]
    ) -> None:
        # Function to handle network responses
        def log_network_response(response):
            try:
                request = response.request
                request_url = request.url
                if (
                    request_url
                    == "https://backend.platform.multion.ai/api/v1/text-to-speech"
                ):
                    # Extract the post data
                    request_payload = request.post_data

                    # Parse the payload
                    parsed_payload = json.loads(request_payload)

                    # Extract the 'text' part of the payload
                    if "text" in parsed_payload:
                        self.write_to_reasoning(parsed_payload["text"])
                        logger.info("Reasoning saved")

                if (
                    request_url
                    == "https://multion-vercel-git-main-multion.vercel.app/api/suggestions"
                ):
                    stop_flag[0] = True
                    logger.info("Exiting after detecting the required network event.")
            except Exception as e:
                logger.error(f"Error processing network response: {e}")

        if self.page:
            # Listen for response events
            self.page.on("response", log_network_response)
        else:
            logger.error("Page object is None, cannot set up network event listener.")

        while not stop_flag[0]:
            await asyncio.sleep(0.001)

    async def save_xpaths_to_db(self, stop_flag: List[bool]) -> None:
        """Delegate to the XPathDatabaseManager for saving XPath data to the database."""
        await self.database_manager.save_xpaths_to_db(
            self.page, self.ClickedElement, stop_flag
        )

    async def close_browser(self):
        try:
            if self.context:
                if self.agent_method != "skyvern":
                    await self.context.close()
            if self.browser:
                if self.agent_method != "skyvern":
                    await self.browser.close()
            if self.playwright:
                await self.playwright.stop()
            logger.info("Browser closed.")
        except Exception as e:
            logger.error(f"Error while closing the browser: {e}")
