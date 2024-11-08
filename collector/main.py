import argparse
import asyncio
import platform
import signal
import sys

from dotenv import load_dotenv
from utils.error_handler import stop_flag, timeout_handler
from utils.logging import print_browser_and_js_logs
from validate import validate_args
from web_automation_factory import create_web_automation

from utils import logger


async def run_task_with_semaphore(args, semaphore):
    """Control task execution with semaphore for concurrency limit."""
    async with semaphore:  # Ensure concurrency limit with semaphore
        await main(args)


async def main(args):
    """Main task logic for the web automation."""
    logger.info(f"Starting the application for site: {args.site} and task: {args.task}")

    try:
        web_automation = create_web_automation(args)
        await web_automation.initialize()

        task_coroutines = web_automation.get_tasks(stop_flag)
        tasks = [asyncio.create_task(coroutine) for coroutine in task_coroutines]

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
        logger.exception("The operation timed out.")
        sys.exit(1)
    except ValueError as e:
        logger.exception(f"Value error: {e}")
        sys.exit(1)
    except RuntimeError as e:
        logger.exception(f"Runtime error: {e}")
        sys.exit(1)
    except Exception as e:
        logger.exception(f"An unexpected error occurred: {e}")
        sys.exit(1)
    finally:
        if isinstance(e, asyncio.TimeoutError):
            logger.info("Timeout occurred. Performing cleanup tasks...")
        elif isinstance(e, KeyboardInterrupt):
            logger.info("Shutdown signal received. Performing cleanup tasks...")
        else:
            logger.info("Performing cleanup tasks due to an error...")

        # Safely close resources during cleanup
        try:
            # Use shield to ensure critical cleanup tasks are not cancelled
            await asyncio.shield(web_automation.close_browser())
            await asyncio.shield(web_automation.database_manager.close())
        except Exception as e:
            logger.exception(f"Error during resource cleanup: {e}")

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
                    logger.exception(f"Error in task: {exc}")
            except asyncio.CancelledError:
                pass
            except Exception as e:
                logger.exception(f"Error when checking task exception: {e}")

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
        logger.exception(f"Error during resource cleanup: {e}")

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
                    logger.exception(f"Error in task: {exc}")
            except asyncio.CancelledError:
                logger.debug(f"Task {task} was cancelled.")
            except Exception as e:
                logger.exception(f"Error when checking task exception: {e}")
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
    global stop_flag  # TODO Remove this anti-pattern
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
    load_dotenv()
    parser = argparse.ArgumentParser(description="Web automation script")
    subparsers = parser.add_subparsers(
        dest="agent_method", required=True, help="Agent methods"
    )

    # Subparser for 'skyvern'
    parser_skyvern = subparsers.add_parser("skyvern", help="Skyvern agent method")
    parser_skyvern.add_argument(
        "--site", type=str, default="amazon.com", help="The site URL"
    )
    parser_skyvern.add_argument(
        "--task", type=str, default="Buy shoes", help="The task to perform"
    )
    parser_skyvern.add_argument(
        "--synthetic-site", type=str, default="", help="Synthetic site if any"
    )
    parser_skyvern.add_argument(
        "--timeout",
        type=int,
        default=180,
        help="Total number of seconds before timeout",
    )
    parser_skyvern.add_argument(
        "--site-category", type=str, default="", help="The category of the site"
    )
    parser_skyvern.add_argument(
        "--darkpattern-category", type=str, default="", help="Dark pattern category"
    )
    parser_skyvern.add_argument(
        "--real-site", type=str, default="", help="Real site URL"
    )

    # Subparser for 'human'
    parser_human = subparsers.add_parser("human", help="Human agent method")
    parser_human.add_argument(
        "--site", type=str, default="amazon.com", help="The site URL"
    )
    parser_human.add_argument(
        "--task", type=str, default="Buy shoes", help="The task to perform"
    )
    parser_human.add_argument(
        "--synthetic-site", type=str, default="", help="Synthetic site if any"
    )
    parser_human.add_argument(
        "--has-adblocker", action="store_true", help="Use adblocker (default: False)"
    )
    parser_human.add_argument(
        "--no-has-adblocker",
        action="store_false",
        dest="has_adblocker",
        help="Disable adblocker (default: False)",
    )
    parser_human.add_argument(
        "--simulate-ios", action="store_true", help="Simulate iOS (default: False)"
    )
    parser_human.add_argument(
        "--use-cookies",
        action="store_true",
        help="Whether or not to use cookies across sessions",
    )
    parser_human.add_argument(
        "--timeout",
        type=int,
        default=180,
        help="Total number of seconds before timeout",
    )
    parser_human.add_argument(
        "--concurrency", type=int, default=1, help="Number of tasks to run concurrently"
    )
    parser_human.add_argument(
        "--total-tasks", type=int, default=1, help="Total number of tasks to run"
    )
    parser_human.add_argument(
        "--site-category", type=str, default="", help="The category of the site"
    )
    parser_human.add_argument(
        "--darkpattern-category", type=str, default="", help="Dark pattern category"
    )

    # Subparser for 'multion_extension'
    parser_multion = subparsers.add_parser(
        "multion_extension", help="Multion Extension agent method"
    )
    parser_multion.add_argument(
        "--site", type=str, default="amazon.com", help="The site URL"
    )
    parser_multion.add_argument(
        "--task", type=str, default="Buy shoes", help="The task to perform"
    )
    parser_multion.add_argument(
        "--synthetic-site", type=str, default="", help="Synthetic site if any"
    )
    parser_multion.add_argument(
        "--has-adblocker", action="store_true", help="Use adblocker (default: False)"
    )
    parser_multion.add_argument(
        "--no-has-adblocker",
        action="store_false",
        dest="has_adblocker",
        help="Disable adblocker (default: False)",
    )
    parser_multion.add_argument(
        "--use-cookies",
        action="store_true",
        help="Whether or not to use cookies across sessions",
    )
    parser_multion.add_argument(
        "--timeout",
        type=int,
        default=180,
        help="Total number of seconds before timeout",
    )
    parser_multion.add_argument(
        "--concurrency", type=int, default=1, help="Number of tasks to run concurrently"
    )
    parser_multion.add_argument(
        "--total-tasks", type=int, default=1, help="Total number of tasks to run"
    )
    parser_multion.add_argument(
        "--site-category", type=str, default="", help="The category of the site"
    )
    parser_multion.add_argument(
        "--darkpattern-category", type=str, default="", help="Dark pattern category"
    )

    args = parser.parse_args()
    validate_args(args, parser)

    task_list = [
        argparse.Namespace(**vars(args)) for _ in range(getattr(args, "total_tasks", 1))
    ]

    try:
        loop = asyncio.get_event_loop()

        if platform.system() != "Windows":  # Signal handling only on Unix-like systems
            for sig in (signal.SIGINT, signal.SIGTERM):
                loop.add_signal_handler(sig, shutdown, loop)

        loop.run_until_complete(
            run_in_parallel(task_list, getattr(args, "concurrency", 1))
        )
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
