import base64
import json
import os
import subprocess
from os import listdir, path
from os.path import basename, join
from typing import Any, Dict

from litellm import completion
from playwright.async_api import Page

from . import logger


async def vlm_crawl_analysis(
    crawls_dir: str, comparison_dir: str, screenshots_taken_at_crawl_time_dir: str
) -> None:
    crawl_files = [f for f in listdir(crawls_dir) if f.endswith("_crawl_result.json")]

    for crawl_file in crawl_files:
        # The screenshot name should be the same as the png name
        screenshot_associated_with_crawl = join(
            screenshots_taken_at_crawl_time_dir,
            crawl_file.replace("_crawl_result.json", "_screenshot.png"),
        )

        if path.exists(screenshot_associated_with_crawl):
            crawl_path = join(crawls_dir, crawl_file)
            image_path = join(
                screenshots_taken_at_crawl_time_dir, screenshot_associated_with_crawl
            )
            comparison_result = await compare_image_and_prompt(crawl_path, image_path)
            comparison_output_path = join(
                comparison_dir,
                basename(crawl_path).replace(
                    "_crawl_result.json", "_comparison_result.json"
                ),
            )
            with open(comparison_output_path, "w") as f:
                json.dump(comparison_result, f, indent=4)
            logger.debug(f"Comparison result saved to {comparison_output_path}")


async def compare_image_and_prompt(crawl_path: str, image_path: str) -> Dict[str, Any]:
    """Compare image and prompt to find missing elements in the HTML using litellm."""

    with open(crawl_path, "r") as crawl_txt:
        crawl_content = crawl_txt.read()

    # Encode image to base64 string
    base64_image = encode_image_to_base64(image_path)

    try:
        # Use litellm for completion
        response = completion(
            model="gpt-4o",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "text",
                            "text": f"""Based on the screenshot, tell me exactly which elements are in the screenshot of the page that are not in the intermediate representation of the HTML. 
Here is the intermediate representation: {crawl_content}
Have the key be the type of element missing (modal, div, etc.) and have the value(s) be a description of the exact missing elements.
For example, if a modal is missing, the key will be modal, and the values will be the visual description of all the missing modals.
Note that by "missing", I mean that the element's text does not exist in the intermediate representation, but it is visible in the screenshot.
If no such elements are found, return an empty JSON. Return your response in JSON only, and with no backticks.""",
                        },
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{base64_image}"
                            },
                        },
                    ],
                }
            ],
            response_format={"type": "json_object"},
        )

        # Extract and return the result from the LLM response
        return json.loads(response["choices"][0]["message"]["content"])
    except json.JSONDecodeError:
        logger.error("Error decoding JSON response from litellm")

        # Attempt to clean and fix the JSON response
        response = completion(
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
            return json_response
        except json.JSONDecodeError:
            logger.error("Error: Invalid JSON response after cleaning")
            return {}
    except Exception as e:
        logger.error(f"An error occurred: {e}")
        return {}


async def convert_video_to_mp4(video_dir: str, db_path: str) -> None:
    """Converts recorded webm video to mp4 using ffmpeg in a non-blocking way."""
    logger.info("Converting video to MP4")

    try:
        for file_name in os.listdir(video_dir):
            if file_name.endswith(".webm"):
                webm_path = os.path.join(video_dir, file_name)
                mp4_path = (
                    os.path.join(video_dir, basename(db_path)) + ".mp4"
                )  # Use basename of db_path for mp4 file name

                ffmpeg_command = [
                    "ffmpeg",
                    "-i",
                    webm_path,  # Input file
                    "-c:v",
                    "libx264",  # Video codec
                    "-preset",
                    "fast",  # Compression speed/quality tradeoff
                    "-crf",
                    "23",  # Constant Rate Factor (higher = more compression)
                    mp4_path,  # Output file
                ]

                # Redirect output to avoid buffer filling up
                with open(os.devnull, "wb") as devnull:
                    process = subprocess.Popen(
                        ffmpeg_command,
                        stdout=devnull,
                        stderr=subprocess.STDOUT,
                        stdin=subprocess.DEVNULL,
                    )
                    process.communicate()  # Wait for the process to finish

                # Remove the original webm file
                os.remove(webm_path)
                logger.info(f"Converted {webm_path} to {mp4_path}")

    except subprocess.CalledProcessError as e:
        logger.error(f"Error converting video: {e}")
    except Exception as e:
        logger.error(f"Failed during video conversion: {e}")


async def capture_screenshot_via_playwright(page: Page, screenshot_path: str):
    """Captures a full-page screenshot using Playwright and saves it to the provided path."""

    try:
        # Wait for the page to fully load
        await page.wait_for_load_state("load")

        # Capture the full-page screenshot
        await page.screenshot(path=screenshot_path, full_page=True)

        logger.debug(f"Screenshot saved at {screenshot_path}.")
    except Exception as e:
        logger.error(f"Failed to capture screenshot via Playwright: {str(e)}")


def encode_image_to_base64(image_path: str) -> str:
    """Encode the image to base64 string to pass in the LLM prompt."""
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode("utf-8")
