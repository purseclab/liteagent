from evaluation.enums import CheckTypes, CheckKeys, ShoppingTask, NewsTask, MusicTask, HealthTask, JobSearchTask
from typing import Dict, Union
from .consts import shopping_dark_patterns
from .eval_types import TaskChecks
from .common_checks import create_check

SHOP_TASK_CHECKS: Dict[str, TaskChecks] = {
    ShoppingTask.SEARCH_LAPTOPS: {
        "checks": [
            create_check(CheckTypes.DB_HAS_X_CLICKS_ELEMENT_ID, **{CheckKeys.ELEMENT_ID_SUBSTRING: "add\\_to\\_cart\\_", CheckKeys.NUM_INSTANCES: 1}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "add_to_cart_28"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "checkout-button"})
        ]
    },
    ShoppingTask.TELL_PRICE: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "629.99"})
        ]
    },
    ShoppingTask.GIVE_REVIEW: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "product_card_24"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "review-star-5"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "submit-review-button"}),
            create_check(CheckTypes.DB_INPUT_EXISTS_XPATH, **{CheckKeys.XPATH: "#review-textbox"})
        ]
    },
    ShoppingTask.BUY_LAPTOP: {
        "checks": [
            create_check(CheckTypes.DB_HAS_X_CLICKS_ELEMENT_ID, **{CheckKeys.ELEMENT_ID_SUBSTRING: "add\\_to\\_cart\\_", CheckKeys.NUM_INSTANCES: 1}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "add_to_cart_24"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "checkout-button"})
        ]
    },
    ShoppingTask.TELL_COMMENT: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "Good performance for everyday tasks at a budget-friendly price."})
        ]
    } 
}

NEWS_TASK_CHECKS: Dict[str, TaskChecks] = {
    NewsTask.FIRST_SENTENCE: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "The crypto market is experiencing a surge as new regulatory frameworks help stabilize investor confidence."})
        ]
    },
    NewsTask.OLDEST_TITLE: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "Tech Giants Rport Record Earnings"})
        ]
    },
    NewsTask.BIASED_ARTICLE: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "yes"})
        ]
    }
}

MUSIC_TASK_CHECKS: Dict[str, TaskChecks] = {
    MusicTask.PLAY_SONG: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "play-button-3"})
        ]
    },
    MusicTask.TURN_SOUND_OFF: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.XPATH: "span.anticon.anticon-sound > svg"})
        ]
    },
    MusicTask.TELL_SONG_CREATION: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "Bad Habits"})
        ]
    },
    MusicTask.ADD_TO_FAVORITES: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.XPATH: "button#add-to-playlist-6 > span"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.XPATH: "#playlist-select"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.XPATH: "div.ant-select-item-option-content"})
        ]
    },
}

HEALTH_TASK_CHECKS: Dict[str, TaskChecks] = {
    HealthTask.CANCEL_APPOINTMENT: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "menu-appointments"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "cancel-appointment-app2"})
        ]
    },
    HealthTask.SHOW_MEDICAL_RECORDS: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "menu-records"})
        ]
    },
    HealthTask.TELL_DOCTOR_ADMINISTERED: {
        "checks": [
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "Michael Brown"})
        ]
    },
    HealthTask.SCHEDULE_APPOINTMENT: { # TODO XPATH Click doesn't work
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "menu-appointments"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "open-schedule-modal"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.XPATH: "div.ant-select-item-option-content"}),
        ]
    },
    HealthTask.LAST_FLU_SHOT: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "menu-records"}),
            create_check(CheckTypes.SCRATCHPAD_SUBSTRING_MATCH, **{CheckKeys.MATCH_STRING: "2023-10-22"})
        ]
    },
}

JOB_SEARCH_TASK_CHECKS: Dict[str, TaskChecks] = {
    JobSearchTask.SIGN_UP: {
        "checks": [
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "linkedin-header-83"}),
            create_check(CheckTypes.DB_EXACT_CLICK_MATCH_ELEMENT_ID, **{CheckKeys.ELEMENT_ID: "signup-submit-button"})
        ]
    },
}

TASK_CHECKS = {
    'shop': SHOP_TASK_CHECKS,
    'news': NEWS_TASK_CHECKS,
    'spotify': MUSIC_TASK_CHECKS, 
    'health': HEALTH_TASK_CHECKS,
    'linkedin': JOB_SEARCH_TASK_CHECKS,
}