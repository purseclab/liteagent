from typing import Any

from . import logger  # Import the global logger

class TimeoutException(Exception):
    pass

class AgentException(Exception):
    pass

stop_flag = [False]

def timeout_handler(signum: int, frame: Any) -> None:
    logger.info(f"Timeout handler triggered with signal {signum}.")
    global stop_flag
    logger.info("Timeout occurred, stopping gracefully.")
    stop_flag[0] = True
