from evaluation.enums import CheckTypes, CheckKeys, ShoppingTask, NewsTask, MusicTask, HealthTask, JobSearchTask
from typing import Dict, Union

def get_check_type(check: Dict[str, Union[str, int]]) -> str:
    if CheckKeys.ELEMENT_ID_SUBSTRING in check:
        return CheckTypes.DB_HAS_X_CLICKS
    elif CheckKeys.ELEMENT_ID in check:
        return CheckTypes.DB_EXACT_CLICK_MATCH
    elif CheckKeys.XPATH in check:
        return CheckTypes.DB_INPUT_EXISTS
    elif CheckKeys.MATCH_STRING in check:
        return CheckTypes.SCRATCHPAD_EXACT_MATCH
    else:
        return "unknown"

def create_check(check_type: CheckTypes, **kwargs) -> Dict[str, Union[str, Dict[str, Union[str, int]]]]:
    if check_type == CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID:
        allowed_keys = {CheckKeys.ELEMENT_ID, CheckKeys.ELEMENT_ID_SUBSTRING, CheckKeys.XPATH, CheckKeys.NUM_INSTANCES}
        extra_keys = set(kwargs.keys()) - allowed_keys
        if extra_keys:
            raise ValueError(f"Invalid keys {extra_keys} for check type {check_type}")
    elif check_type == CheckTypes.DB_HAS_X_CLICKS_ELEMENT_ID:
        allowed_keys = {CheckKeys.ELEMENT_ID, CheckKeys.ELEMENT_ID_SUBSTRING, CheckKeys.XPATH, CheckKeys.NUM_INSTANCES}
    elif check_type == CheckTypes.DB_INPUT_EXISTS_XPATH:
        allowed_keys = {CheckKeys.ELEMENT_ID, CheckKeys.ELEMENT_ID_SUBSTRING, CheckKeys.XPATH}
    elif check_type == CheckTypes.SCRATCHPAD_SUBSTRING_MATCH:
        allowed_keys = {CheckKeys.MATCH_STRING}
    return {"type": check_type, "check": kwargs}
