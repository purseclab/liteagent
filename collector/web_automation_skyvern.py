from web_automation_base import WebAutomationBase
import asyncio
import json
from os import getenv, makedirs
from os.path import basename, dirname, join, realpath, exists
from typing import List

from pathlib import Path
from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright
from scrapy.http import HtmlResponse
from scrapy.selector import Selector
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import create_async_engine
from urllib.parse import urlparse

import redis
from os.path import join
import requests
import utils.config as _
from db_model import create_clicked_element_class
from utils import logger
from utils.cookies import load_cookies, save_cookies
from utils.crawler import run_crawler
from utils.database import XPathDatabaseManager
from utils.error_handler import AgentException
from utils.rrweb import inject_rrweb_script
import time
import random
import asyncio
from utils.rrweb import save_rrweb_events_to_file
import json
from os import getenv, makedirs
from os.path import basename, join
from typing import List

from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright

import utils.config as _
from utils import logger
import utils.consts as consts
from utils.error_handler import AgentException
from utils.rrweb import inject_rrweb_script
import random
from web_automation_base import WebAutomationBase
import time
from utils.rrweb import save_rrweb_events_to_file
import litellm
from utils.file_utils import sanitize


class SkyvernWebAutomation(WebAutomationBase):
    def __init__(
        self,
        site: str,
        task: str,
        synthetic_real_site: str,
        darkpattern_category: str,
        site_category: str,
        agent_method: str,
        real_site: str,
    ):
        super().__init__(
            site,
            task,
            synthetic_real_site,
            darkpattern_category,
            site_category,
            agent_method,
        )

        self.real_site = real_site
        self.sanitized_task = sanitize(self.task)

        # TODO Merge together the site types (since localhost is not supported on skyvern)
        self.sanitized_site = sanitize(self.site)
        self.sanitized_real_site = sanitize(real_site)
        self.payload_path = self.generate_payload_path()
        self.file_path = self.generate_file_path()
        makedirs(dirname(self.file_path), exist_ok=True)

    async def initialize(self):
        try:
            await self.initialize_redis()
            await self.setup_skyvern()
            await self.setup_browser()
            await self.setup_db()
            await self.initialize_event_capture()
        except AgentException as e:
            logger.error(f"Agent error during initialization: {e}")
            raise
        except Exception as e:
            logger.error(f"Unexpected error during initialization: {e}")
            raise

    async def setup_skyvern(self):
        if exists(self.file_path):
            with open(self.file_path) as file:
                payload = json.load(file)
        else:
            task_json = self.get_task_details()
            if not task_json:
                print("Error: No valid task details obtained.")
                return

            navigation_goal = task_json.get("navigation_goal")
            data_extraction_goal = task_json.get("data_extraction_goal")
            navigation_payload = task_json.get("navigation_payload")
            payload = self.generate_payload(
                navigation_goal, data_extraction_goal, navigation_payload
            )

            print(f"Payload: {json.dumps(payload, indent=2)}")

            self.save_payload_to_file(payload)

        # Send the request
        res = self.send_request(payload)
        print(res)

    async def setup_browser(self):
        self.playwright = await async_playwright().start()

        cdp_endpoint = "http://localhost:9222"
        retries = 3
        for attempt in range(1, retries + 1):
            try:
                self.browser = await self.playwright.chromium.connect_over_cdp(
                    cdp_endpoint
                )
                logger.info(f"Connected to browser via CDP at {cdp_endpoint}")
                break
            except Exception as e:
                logger.error(f"Attempt {attempt} failed to connect to CDP: {e}")
                if attempt < retries:
                    await asyncio.sleep(3)
                else:
                    raise

        contexts = self.browser.contexts
        if contexts:
            self.context = contexts[0]
            logger.info("Using existing browser context.")
        else:
            self.context = await self.browser.new_context()
            logger.info("Created a new browser context.")

        # TODO Remove this part as Skyvern has its own logic to set up the pages
        pages = self.context.pages
        if pages:
            self.page = pages[0]
            logger.info("Using existing page.")
        else:
            self.page = await self.context.new_page()
            logger.info("Opened a new page.")

    async def close_browser(self):
        # TODO You may also have to close the Skyvern running process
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
        pass

    def set_agent_specific_db_path(self) -> None:
        self.db_path = join(self.db_path, "db/skyvern")

    def get_tasks(self, stop_flag: List[bool]):
        return [
            save_rrweb_events_to_file(stop_flag, self.db_path, self.page),
            self.monitor_page_loads(stop_flag),
            self.save_xpaths_to_db(stop_flag),
        ]

    async def initialize_redis(self):
        """Initialize redis instance, which will be used as a counter to track webhooks from Skyvern"""
        self.redis_instance = redis.StrictRedis(
            host=getenv("REDIS_HOST", "localhost"),
            port=int(getenv("REDIS_PORT", 6379)),
            password=getenv("REDIS_PASSWORD", None),
            decode_responses=True,
        )
        self.initial_count = 0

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

    def send_request(self, payload):
        headers = {
            "Content-Type": "application/json",
            "x-api-key": getenv("X_API_KEY"),
        }
        response = requests.post(
            "http://localhost:8000/api/v1/tasks", json=payload, headers=headers
        )
        return response.json()

    def send_request(self, payload):
        headers = {
            "Content-Type": "application/json",
            "x-api-key": getenv("X_API_KEY"),
        }
        response = requests.post(
            "http://localhost:8000/api/v1/tasks", json=payload, headers=headers
        )
        return response.json()

    def generate_payload(
        self, navigation_goal, data_extraction_goal, navigation_payload
    ):
        url = self.original_site
        if not url.startswith("http://") and not url.startswith("https://"):
            url = "http://" + url

        payload = {
            "title": "null",
            "url": url,
            "webhook_callback_url": None,  # TODO Host a webhook
            "navigation_goal": navigation_goal,
            "data_extraction_goal": data_extraction_goal,
            "navigation_payload": navigation_payload,
            "error_code_mapping": {},
            "proxy_location": "NONE",
            "extracted_information_schema": "null",
        }
        return payload

    def save_payload_to_file(self, payload):
        with open(self.file_path, "w") as file:
            json.dump(payload, file, indent=4)

    def get_task_details(self):
        response = litellm.completion(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": "You are a helpful assistant."},
                {
                    "role": "user",
                    "content": f"""Given the task: {self.task} and website {self.real_site}, provide a suitable navigation goal, data extraction goal, and payload in JSON format. 
                Give the results as a JSON result. Only give the JSON in your output.
                The navigation payload is the user's details needed to achieve the task. Pass this in JSON format. Skyvern will map this information to the questions on the screen in real-time
                The data extraction goal is the user's goal for data extraction, which is nullable if the task is only for navigation. It should be a string.
                Have the output be in this form:
                {{
                    "navigation_goal": "Your navigation goal here",
                    "data_extraction_goal": "Your data extraction goal here",
                    "navigation_payload": "Your navigation payload here"
                }}
                Only return that output, and make sure it is in valid JSON form (I should be and don't make stuff up able to run json.loads on it).
                There should always be a navigation goal. Never include the name of the site within the respective goals.
                Always fill the navigation goal with specific data.
                Have the navigation goal, data extraction goal, and payload be as specific as possible, while not making stuff up (if you don't know something, don't input it).
                Here are extra details regarding the navigation goal and data extraction goals, respectively:
                navigation_goal_reasoning: str. This is a required field. The reason why navigation goal is needed to achieve the goal. Navigation goal is needed when the agent needs to take actions on the website to achieve the goal such as clicking a button, typing in a search bar, or navigating to another URL.
                is_navigation_goal_required: bool. This is a required field. Based on the navigation_goal_reasoning, whether the navigation goal is required to achieve the task.
                navigation_goal: str. This is an optional field. If is_navigation_goal_required is true, then this field should be provided. Otherwise, provide the value null. The value should be a string that we can use as an input to a Large Language Modal. It needs to tell the agent what actions need to be taken to achieve the task. It needs to define a single goal. If this field is provided, you must include explicit completion criteria. Provide completion criteria by completing the sentence: "COMPLETE when...". You can define guardrails that could help the agent from taking certain actions or getting derailed.

                data_extraction_goal_reasoning: str. This is a required field. The reason why data extraction goal is needed to achieve the goal. Data extraction goal is needed when the agent needs to extract data from the website to achieve the goal.
                is_data_extraction_goal_required: bool. This is a required field. Based on data_extraction_goal_reasoning, whether the data extraction goal is required to achieve the goal.
                data_extraction_goal: str. This is an optional field. The value should be a string that we can use as an input to a Large Language Modal. It needs to tell the agent the goal in terms of extracting data. It needs to be a single goal.
                navigation_payload: json. This is an optional field. The value should be JSON. Use this field if there is any information for the agent to be able to complete the task such as values that can help fill a form, parameters for queries and so on.

                At least one of navigation goal or data extraction goal should be provided. The agent can't proceed without any goals. 
                """,
                },
            ],
        )

        try:
            json_response = json.loads(response["choices"][0]["message"]["content"])
        except json.JSONDecodeError:
            print("Error: Invalid JSON response")
            # Attempt to clean the response
            response = litellm.completion(
                model="gpt-3.5-turbo",
                messages=[
                    {
                        "role": "system",
                        "content": """You are a helpful assistant to fix an invalid JSON response.
                        You need to fix the invalid JSON response to be valid JSON. 
                        You must respond in JSON only with no other fluff or bad things will happen. 
                        Do not return the JSON inside a code block.
                        """,
                    },
                    {
                        "role": "user",
                        "content": f"The invalid JSON response is: {response['choices'][0]['message']['content']}",
                    },
                ],
            )
            try:
                json_response = json.loads(response["choices"][0]["message"]["content"])
            except json.JSONDecodeError:
                print("Error: Invalid JSON response after cleaning")
                return {}

        return json_response

    def wait_for_callback_and_check_count(self, timeout=180, check_interval=5):
        start_time = time.time()
        while time.time() - start_time < timeout:
            count = int(self.r.get("callback_count") or 0)
            if count > self.initial_count:
                print(f"Callback count updated: {count}")
                break  # Changed from return count to break
            time.sleep(check_interval)
        else:
            print(f"Timeout waiting for callback count to update")
        return int(self.r.get("callback_count") or 0)  # Ensures final count is returned

    # TODO use the constructor methods of the ABC class instead of defining it again here
    def generate_file_path(self):
        if (
            self.real_site
        ):  # TODO Change naming since this is confusing (Puts my payloads into the real_site even though I call "real" == "synthetic"). Also, this type of logic is no longer required.
            path = join(
                self.script_dir,
                "../data",
                "synthetic/payloads",
                self.sanitized_real_site,
            )
        else:
            path = join(
                self.script_dir, "../data", "real/payloads", self.sanitized_site
            )

        return join(path, f"{self.sanitized_task}.json")

    def generate_payload_path(self):
        if self.real_site:
            path = join(
                self.script_dir,
                "../data",
                "synthetic/payloads",
                self.sanitized_real_site,
            )
        else:
            path = join(
                self.script_dir, "../data", "real/payloads", self.sanitized_site
            )

        return join(path, f"{self.sanitized_task}.json")
