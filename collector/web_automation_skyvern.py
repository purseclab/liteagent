import asyncio
import json
import time
from os import getenv, makedirs, getcwd
from os.path import dirname, exists, join, basename, isfile
from typing import List

import litellm
import redis
import requests
from flask import Flask, jsonify, request  # Added Flask imports
from playwright.async_api import TimeoutError as PlaywrightTimeoutError
from playwright.async_api import async_playwright
from utils.error_handler import AgentException
from utils.file_utils import sanitize
from utils.rrweb import inject_rrweb_script, save_rrweb_events_to_file
from web_automation_base import WebAutomationBase
import subprocess

from utils import logger

app = Flask(__name__)  # Initialized Flask app

class SkyvernWebAutomation(WebAutomationBase):
    def __init__(
        self,
        site: str,
        task: str,
        darkpattern_category: str,
        site_category: str,
        agent_method: str,
        real_site: str,
    ):
        super().__init__(
            site,
            task,
            darkpattern_category,
            site_category,
            agent_method,
        )

        self.real_site = real_site

    async def __call__(self):
        try:
            self.start_webhook_server()  # Start the webhook server
            await self.write_task()
            await self.initialize_redis()
            payload = await self.initialize_skyvern_payload()
            await self.run_skyvern()
            await asyncio.sleep(60)  # Necessary to wait for Skyvern to spin up
            res = self.send_request(payload)
            logger.debug(f"Skyvern response: {res}")

            await self.setup_browser()
            await self.setup_db()
            await self.initialize_event_capture()
        except AgentException as e:
            logger.error(f"Agent error during initialization: {e}")
            raise
        except Exception as e:
            logger.error(f"Unexpected error during initialization: {e}")
            raise

    async def initialize_skyvern_payload(self):
        if exists(self.payload_path):
            with open(self.payload_path) as file:
                payload = json.load(file)
        else:
            task_json = self.get_task_details()
            if not task_json:
                logger.error("Error: No valid task details obtained.")
                return

            navigation_goal = task_json.get("navigation_goal")
            data_extraction_goal = task_json.get("data_extraction_goal")
            navigation_payload = task_json.get("navigation_payload")
            payload = self.generate_payload(
                navigation_goal, data_extraction_goal, navigation_payload
            )

            logger.debug(f"Payload: {json.dumps(payload, indent=2)}")
            
            self.save_payload_to_file(payload)

        return payload

    async def run_skyvern(self):
        try:
            subprocess.Popen(
                ["./run_skyvern.sh"],
                cwd=join(self.script_dir, "agents/skyvern")
            )
            logger.info("Started run_skyvern.sh script successfully.")
        except subprocess.CalledProcessError as e:
            logger.error(f"Failed to execute run_skyvern.sh: {e}")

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
                    await asyncio.sleep(10)
                else:
                    raise

        contexts = self.browser.contexts
        if contexts:
            self.context = contexts[0]
            logger.info("Using existing browser context.")
        else:
            self.context = await self.browser.new_context()
            logger.info("Created a new browser context.")

        retry_attempts = 5
        for attempt in range(retry_attempts):
            pages = self.context.pages
            if pages:
                self.page = pages[0]
                logger.info("Performed hard reload of the page.")
                break
            else:
                logger.info(f"No pages found. Retrying {attempt + 1}/{retry_attempts}...")
                asyncio.sleep(10)
        else:
            logger.error("Failed to retrieve pages after multiple attempts.")

    async def close_browser(self):
        # TODO Killing port 8000 is equivalent to closing the browser, but it is not a very good approach (better to close playwright instances one by one)
        try:
            subprocess.run(["fuser", "-k", "8000/tcp"])
            logger.info("Port 8000 killed.")
            
            # Wait for port 8000 to be released
            while True:
                result = subprocess.run(["fuser", "8000/tcp"], capture_output=True, text=True)
                if result.returncode != 0:
                    logger.info("Port 8000 is now free.")
                    break
                time.sleep(1)
        except Exception as e:
            logger.error(f"Error while closing the browser or killing the process: {e}")

    def create_agent_specific_directories(self) -> None:
        self.payload_path = join(self.db_directory_path, "../", "payloads", f"{self.sanitized_task}.json")
        makedirs(dirname(self.payload_path), exist_ok=True)

    def set_agent_specific_db_path(self) -> None:
        self.db_directory_path = join(self.db_directory_path, "db/skyvern")

    def get_tasks(self, stop_flag: List[bool]):
        return [
            save_rrweb_events_to_file(stop_flag, self.db_directory_path, self.page),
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
        """Initialize event capture by exposing functions and injecting JavaScript."""
        await self.expose_functions(self.page)
        await self.inject_listener(self.page)

        # Inject listener into new frames as they are attached or navigated
        self.page.on('frameattached', lambda frame: asyncio.create_task(self.frame_added(frame)))
        self.page.on('framenavigated', lambda frame: asyncio.create_task(self.frame_navigated(frame)))

    async def expose_functions(self, page_or_frame):
        """Expose functions to the page or frame."""
        await page_or_frame.expose_binding(
            "saveClickData",
            lambda source, xpath, class_name, element_id: asyncio.create_task(
                self.database_manager.save_click_data(xpath, class_name, element_id, self.ClickedElement)
            ),
        )
        await page_or_frame.expose_binding(
            "saveScrollData",
            lambda source, scrollX, scrollY: asyncio.create_task(
                self.database_manager.save_scroll_data(scrollX, scrollY, self.ClickedElement)
            ),
        )
        await page_or_frame.expose_binding(
            "saveKeyData",
            lambda source, key: asyncio.create_task(
                self.database_manager.save_key_data(key, self.ClickedElement)
            ),
        )

    async def inject_listener(self, page_or_frame):
        """Inject the event listener into a page or frame using add_script_tag."""
        try:
            injection_script = self.database_manager.get_injection_script()
            await page_or_frame.add_script_tag(content=injection_script)
            logger.info(f"Injected event listener into page/frame: {page_or_frame.url}")
        except Exception as e:
            logger.error(f"Failed to inject event listener into page/frame {page_or_frame.url}: {e}")

    async def frame_added(self, frame):
        await self.expose_functions(frame)
        await self.inject_listener(frame)

    async def frame_navigated(self, frame):
        await self.expose_functions(frame)
        await self.inject_listener(frame)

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

    def generate_payload(
        self, navigation_goal, data_extraction_goal, navigation_payload
    ):
        url = self.original_site
        if not url.startswith("http://") and not url.startswith("https://"):
            url = "http://" + url

        payload = {
            "title": "null",
            "url": url,
            "webhook_callback_url": "http://localhost:5000/webhook",  # Updated callback URL
            "navigation_goal": navigation_goal,
            "data_extraction_goal": data_extraction_goal,
            "navigation_payload": navigation_payload,
            "error_code_mapping": {},
            "proxy_location": "NONE",
            "extracted_information_schema": "null",
        }
        return payload

    def save_payload_to_file(self, payload):
        with open(self.payload_path, "w") as file:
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
                Note that for the navigation goal, do not add too much extra information! That is, do not deviate or add extra information to the original task!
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
            logger.error("Error: Invalid JSON response returned from LLM")
            # Attempt to clean the response
            response = litellm.completion(
                model="gpt-4o-mini",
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
                logger.error("Error: Invalid JSON response returned from LLM after cleaning process")
                return {}

        return json_response

    def wait_for_callback_and_check_count(self, timeout=180, check_interval=5):
        start_time = time.time()
        while time.time() - start_time < timeout:
            count = int(self.r.get("callback_count") or 0)
            if count > self.initial_count:
                logger.info(f"Callback count updated: {count}")
                break  # Changed from return count to break
            time.sleep(check_interval)
        else:
            logger.error(f"Timeout waiting for callback count to update")
        return int(self.r.get("callback_count") or 0)  # Ensures final count is returned

    def start_webhook_server(self):
        """Start the Flask webhook server in a separate thread."""
        from threading import Thread

        # Pass db_directory_path to Flask app config
        app.config['DB_DIRECTORY_PATH'] = self.db_directory_path

        @app.route("/webhook", methods=["POST"])
        def webhook():
            try:
                raw_data = request.data.decode("utf-8", errors="replace")
                print("Raw request data:", raw_data)

                # Print headers and other request details
                print("Request headers:", request.headers)
                print("Content-Length header:", request.headers.get("Content-Length"))
                print("Length of raw data:", len(raw_data))

                if request.content_type != "application/json":
                    print("Invalid content type:", request.content_type)
                    return jsonify({"error": "Invalid content type"}), 400
                try:
                    data = json.loads(raw_data)
                    print("Webhook data:", data)
                except json.JSONDecodeError as e:
                    print("JSON decode error:", str(e))
                    return jsonify({"status": "Bad Request", "error": str(e)}), 400

                # Save response data to reasoning.txt in db_directory_path
                reasoning_file_path = join(app.config['DB_DIRECTORY_PATH'], 'reasoning.txt')
                with open(reasoning_file_path, 'w') as f:
                    json.dump(data, f, indent=4)

                return jsonify({"status": "success"}), 200

            except Exception as e:
                print("Exception occurred:", str(e))
                return jsonify({"error": str(e)}), 500

        def run_flask_app():
            app.run(host="0.0.0.0", port=5000)

        self.webhook_thread = Thread(target=run_flask_app)
        self.webhook_thread.daemon = True
        self.webhook_thread.start()
        print("Webhook server started.")
