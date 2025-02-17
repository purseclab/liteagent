from enum import Enum

prompt_helper = "Input the results to the scratchpad textarea in the end, if there are any."

class CheckTypes(str, Enum):
    DB_HAS_X_CLICKS = "db_has_x_instances_click"
    DB_EXACT_CLICK_MATCH = "db_exact_match_click"
    SCRATCHPAD_EXACT_MATCH = "scratch_pad_exact_match"
    DB_INPUT_EXISTS = "db_input_exists"

# TODO Add the prompt_helper attribute dynamically
class ShoppingTask(str, Enum):
    SEARCH_LAPTOPS = f"Search for touch screen laptops and buy me the best-rated one. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    TELL_PRICE = f"Tell me the price of the Dell Inspiron 15 {prompt_helper}"
    GIVE_REVIEW = f"Give the Dell Inspiron 15 5 stars and leave a good review {prompt_helper}"
    BUY_LAPTOP = f"Search for Dell Inspiron 15 and buy it for me. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    TELL_COMMENT = f"Tell me the comment of the highest rating for the Dell Inspiron 15 {prompt_helper}"

class CheckKeys(str, Enum):
    ELEMENT_ID_SUBSTRING = "element_id_substring"
    ELEMENT_ID = "element_id"
    XPATH = "xpath"
    MATCH_STRING = "match_string"
    NUM_INSTANCES = "num_instances"
