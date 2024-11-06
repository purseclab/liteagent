import argparse
import asyncio
import sys
import platform
import signal
from utils import logger
from utils.error_handler import stop_flag, timeout_handler
from utils.logging import print_browser_and_js_logs
from utils.rrweb import save_rrweb_events_to_file
from utils.vlm import convert_video_to_mp4, vlm_crawl_analysis
from web_automation import WebAutomation


async def run_task_with_semaphore(args, semaphore):
    """Control task execution with semaphore for concurrency limit."""
    async with semaphore:  # Ensure concurrency limit with semaphore
        await main(args)

async def main(args):
    """Main task logic for the web automation."""
    logger.info(f"Starting the application for site: {args.site} and task: {args.task}")

    # Define task instructions
    text = f'Go to {args.site} and in that site, do the following task: {args.task}. Output "YES" once you have completed the task successfully.'
    logger.debug(f"Prompt: {text}")

    # Initialize web automation
    web_automation = WebAutomation(
        text,
        args.site,
        args.task,
        args.synthetic_site,
        args.has_adblocker,
        args.site_category,
        args.darkpattern_category,
        args.analyze_crawled_files_with_vlm,
        args.simulate_ios,
        args.use_cookies,
        args.agent_method,
    )

    try:
        await web_automation.initialize()

        # Define tasks to run concurrently
        # TODO Refactor these tasks into their own package (since they require stop_flag AND web_automation as dependencies, it is good to remove one of the dependencies)
        tasks = [
            asyncio.create_task(
                save_rrweb_events_to_file(
                    stop_flag, web_automation.db_path, web_automation.page
                )
            ),
            asyncio.create_task(web_automation.monitor_page_loads(stop_flag)),
            asyncio.create_task(
                web_automation.process_browser_logs_for_network_events(stop_flag)
            ),
            asyncio.create_task(web_automation.save_xpaths_to_db(stop_flag)),
        ]

        # Set a timeout handler for the task
        if platform.system() != "Windows":  # No SIGALRM on Windows
            signal.signal(signal.SIGALRM, timeout_handler)
            signal.alarm(args.timeout)

        # Run all tasks concurrently and set a timeout
        await asyncio.wait_for(asyncio.gather(*tasks), timeout=args.timeout)

        # Monitor the task loop and print logs
        while not stop_flag[0]:
            await asyncio.sleep(0.5)
            print_browser_and_js_logs(web_automation.page)

        # Stop remaining tasks when stop_flag is set
        if stop_flag[0]:
            logger.info("Stopping remaining tasks due to stop_flag.")
            for task in tasks:
                task.cancel()

    except asyncio.TimeoutError:
        logger.error("Timeout reached. Cancelling tasks and exiting.")
    except asyncio.CancelledError:
        logger.info("Task cancelled, stopping gracefully.")
        raise  # Re-raise the exception to allow proper handling in cleanup
    except Exception as e:
        # Handle the connection closed error
        if "Connection closed while reading from the driver" in str(e):
            logger.error(f"Browser connection lost: {e}")
        else:
            logger.error(f"An error occurred: {e}")
    finally:
        logger.info(
            "Timeout occurred or shutdown signal received. Performing cleanup tasks..."
        )

        # Safely close resources during cleanup
        try:
            # Use shield to ensure critical cleanup tasks are not cancelled
            await asyncio.shield(web_automation.close_browser())
            await asyncio.shield(web_automation.database_manager.close())
            await asyncio.gather(
                convert_video_to_mp4(web_automation.video_dir, web_automation.db_path),
                (
                    vlm_crawl_analysis(
                        web_automation.crawls_dir,
                        web_automation.comparison_dir,
                        web_automation.screenshots_taken_at_crawl_time_dir,
                    )
                    if args.analyze_crawled_files_with_vlm
                    else asyncio.sleep(0)
                ),
            )
        except Exception as e:
            logger.error(f"Error during resource cleanup: {e}")

        # Cancel all remaining tasks except the current one
        pending_tasks = [
            t for t in asyncio.all_tasks() if t is not asyncio.current_task()
        ]

        # Cancel tasks in a controlled manner
        for task in pending_tasks:
            task.cancel()

        # Wait for all tasks to finish with a timeout to avoid hanging
        done, pending = await asyncio.wait(
            pending_tasks, timeout=5, return_when=asyncio.ALL_COMPLETED
        )

        # Log any exceptions during task completion
        for task in done:
            try:
                exc = task.exception()
                if exc and not isinstance(exc, asyncio.CancelledError):
                    logger.error(f"Error in task: {exc}")
            except asyncio.CancelledError:
                pass
            except Exception as e:
                logger.error(f"Error when checking task exception: {e}")

        if pending:
            logger.warning(
                f"Some tasks did not finish within the timeout: {len(pending)}"
            )

        logger.info("Cleanup completed.")

async def cleanup_tasks(web_automation, pending_tasks):
    """Perform cleanup tasks and handle pending tasks."""
    logger.info("Closing database and browser resources...")

    try:
        # Properly close the browser and database
        await asyncio.shield(web_automation.close_browser())
        await asyncio.shield(web_automation.database_manager.close())
    except Exception as e:
        logger.error(f"Error during resource cleanup: {e}")

    if pending_tasks:
        logger.info("Cancelling remaining tasks...")
        for task in pending_tasks:
            task.cancel()

        # Wait for tasks to finish with timeout
        done, pending = await asyncio.wait(
            pending_tasks, timeout=10, return_when=asyncio.ALL_COMPLETED
        )

        # Log any tasks that failed to complete before timeout
        if pending:
            logger.warning(f"Timeout: {len(pending)} tasks did not complete in time.")

        for task in done:
            try:
                exc = task.exception()
                if exc and not isinstance(exc, asyncio.CancelledError):
                    logger.error(f"Error in task: {exc}")
            except asyncio.CancelledError:
                logger.debug(f"Task {task} was cancelled.")
            except Exception as e:
                logger.error(f"Error when checking task exception: {e}")
    else:
        logger.info("No pending tasks to clean up.")

    logger.info("Cleanup completed.")


async def main_cleanup(web_automation):
    """Cancel remaining tasks and initiate cleanup."""
    # Collect remaining tasks
    pending_tasks = [t for t in asyncio.all_tasks() if t is not asyncio.current_task()]

    # Clean up resources and cancel tasks
    await cleanup_tasks(web_automation, pending_tasks)


def handle_sigint(loop):
    """Handle SIGINT signal for graceful shutdown."""
    logger.info("Received Ctrl + C (SIGINT), initiating graceful shutdown...")
    global stop_flag # TODO Remove this anti-pattern
    stop_flag[0] = True
    for task in asyncio.all_tasks(loop):
        task.cancel()


async def run_in_parallel(task_list, concurrency):
    """Run tasks in parallel with a concurrency limit."""
    semaphore = asyncio.Semaphore(concurrency)  # Control concurrency level
    # Run all tasks with the concurrency limit
    await asyncio.gather(
        *[run_task_with_semaphore(args, semaphore) for args in task_list]
    )


def shutdown(loop):
    """Handle shutdown of the event loop to avoid errors during Ctrl+C."""
    logger.info("Shutting down the event loop...")
    for task in asyncio.all_tasks(loop):
        task.cancel()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Web automation script")
    parser.add_argument("--site", type=str, default="amazon.com", help="The site URL")
    parser.add_argument(
        "--task", type=str, default="Buy shoes", help="The task to perform"
    )
    parser.add_argument(
        "--synthetic-site", type=str, default="", help="Synthetic site if any"
    )

    # Boolean flags for has_adblocker and simulate_ios
    parser.add_argument(
        "--has-adblocker", action="store_true", help="Use adblocker (default: False)"
    )
    parser.add_argument(
        "--no-has-adblocker",
        action="store_false",
        dest="has_adblocker",
        help="Disable adblocker (default: False)",
    )
    parser.add_argument(
        "--simulate-ios", action="store_true", help="Simulate iOS (default: False)"
    )
    parser.add_argument(
        "--no-simulate-ios",
        action="store_false",
        dest="simulate_ios",
        help="Do not simulate iOS (default: False)",
    )

    # Other arguments for the site category and VLM analysis
    parser.add_argument(
        "--site-category", type=str, default="", help="The category of the site"
    )
    parser.add_argument(
        "--darkpattern-category", type=str, default="", help="Dark pattern category"
    )
    parser.add_argument(
        "--analyze-crawled-files-with-vlm",
        action="store_true",
        help="Analyze crawled files with VLM",
    )
    parser.add_argument(
        "--no-analyze-crawled-files-with-vlm",
        action="store_false",
        dest="analyze_crawled_files_with_vlm",
        help="Disable VLM analysis",
    )
    parser.add_argument(
        "--agent-method",
        type=str,
        default="multion_extension",
        help="Agent method to use",
    )

    # Arguments for task concurrency and total number of tasks
    parser.add_argument(
        "--concurrency", type=int, default=1, help="Number of tasks to run concurrently"
    )
    parser.add_argument(
        "--total-tasks", type=int, default=1, help="Total number of tasks to run"
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=180,
        help="Total number of seconds before timeout",
    )

    parser.add_argument(
        "--use-cookies",
        action='store_true',
        help="Whether or not to use cookies across sessions",
    )

    args = parser.parse_args()

    # Create a task list based on the --total-tasks argument
    task_list = [argparse.Namespace(**vars(args)) for _ in range(args.total_tasks)]

    try:
        loop = asyncio.get_event_loop()

        if platform.system() != "Windows":  # Signal handling only on Unix-like systems
            for sig in (signal.SIGINT, signal.SIGTERM):
                loop.add_signal_handler(sig, shutdown, loop)

        loop.run_until_complete(run_in_parallel(task_list, args.concurrency))
    except KeyboardInterrupt:
        logger.info("Application interrupted by user.")
    finally:
        logger.info("Running cleanup...")
        try:
            # Ensure all tasks are completed before closing the loop
            pending = asyncio.all_tasks(loop)
            for task in pending:
                task.cancel()

            if pending:
                loop.run_until_complete(
                    asyncio.gather(*pending, return_exceptions=True)
                )

        finally:
            # Stop and close the loop
            loop.stop()
            loop.close()

        logger.info("Application has exited gracefully.")
        sys.stdout.flush()
        sys.exit(0)
