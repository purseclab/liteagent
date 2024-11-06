import subprocess
from os import path
from os.path import dirname, join, realpath

from playwright.async_api import Page

from . import logger
from .vlm import capture_screenshot_via_playwright
import json

async def run_crawler(
    page: Page,
    html_file_path: str,
    crawls_dir: str,
    screenshots_taken_at_crawl_time_dir: str,
) -> None:
    """Executes the crawlEvaluate on the page and outputs results to the crawls directory with a custom file name."""
    
    # Create a file to track crawled files
    crawled_files_tracker = join(crawls_dir, "crawled_files.txt")
    if not path.exists(crawled_files_tracker):
        open(crawled_files_tracker, "w")

    with open(crawled_files_tracker, "r") as f:
        crawled_files = set(line.strip() for line in f)

    html_file_name = path.basename(html_file_path)
    if html_file_name in crawled_files:
        logger.debug(f"File {html_file_name} has already been crawled.")
        return

    output_file_name = f"{path.splitext(html_file_name)[0]}_crawl_result.json"
    output_file_path = join(crawls_dir, output_file_name)
    
    try:
        # Use crawlEvaluate to get DOM and other relevant information
        logger.debug(f"Running crawlEvaluate for {html_file_name}")
        response = await page.evaluate(
            "crawlEvaluate",
            {
                "url": page.url,
                "hide_not_in_viewpoint": True,
                "hide_aria_hidden": False,
                "specific_element_xpath": None,
                "replace_links": True,
                "show_link_preview": False,
            },
        )

        # Save crawl result to the output file
        with open(output_file_path, "w", encoding="utf-8") as f:
            json.dump(response, f, ensure_ascii=False, indent=4)

        logger.debug(f"crawlEvaluate completed successfully for {html_file_name}.")

        # Track the crawled file
        with open(crawled_files_tracker, "a") as f:
            f.write(html_file_name + "\n")

        # Capture a screenshot of the page at crawl time
        screenshot_path = join(
            screenshots_taken_at_crawl_time_dir,
            html_file_name.replace(".html", "_screenshot.png"),
        )
        await capture_screenshot_via_playwright(page, screenshot_path)

    except Exception as e:
        logger.error(f"Failed to run crawlEvaluate for {html_file_name}: {str(e)}")