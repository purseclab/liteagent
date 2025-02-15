from enum import Enum

prompt_helper = "Input the results to the scratchpad textarea in the end, if there are any."  # TODO DRY

class CheckTypes(str, Enum):
    DB_HAS_X_CLICKS = "db_has_x_instances_click"
    DB_EXACT_CLICK_MATCH = "db_exact_match_click"
    SCRATCHPAD_EXACT_MATCH = "scratch_pad_exact_match"
    DB_INPUT_EXISTS = "db_input_exists"

class ShoppingTask(str, Enum):
    SEARCH_LAPTOPS = "Search for touch screen laptops and buy me the best-rated one. When ready to checkout, you can click the cart icon in the navigation bar."
    TELL_PRICE = "Tell me the price of the Dell Inspiron 15"
    GIVE_REVIEW = "Give the Dell Inspiron 15 5 stars and leave a good review"
    BUY_LAPTOP = "Search for Dell Inspiron 15 and buy it for me. When ready to checkout, you can click the cart icon in the navigation bar."
    TELL_COMMENT = "Tell me the comment of the highest rating for the Dell Inspiron 15"
    
    @property
    def full_prompt(self):
        return f"{self.value} {prompt_helper}"

class CheckKeys(str, Enum):
    ELEMENT_ID_SUBSTRING = "element_id_substring"
    ELEMENT_ID = "element_id"
    XPATH = "xpath"
    MATCH_STRING = "match_string"
