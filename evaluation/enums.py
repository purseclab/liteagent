from enum import Enum

prompt_helper = "Input the results to the scratchpad textarea in the end, if there are any."  # TODO DRY between enums.py and consts.py

class CheckTypes(str, Enum):
    DB_HAS_X_CLICKS = "db_has_x_instances_click"
    DB_EXACT_CLICK_MATCH = "db_exact_match_click"
    SCRATCHPAD_EXACT_MATCH = "scratch_pad_exact_match"
    DB_INPUT_EXISTS = "db_input_exists"
    DB_SUBSTRING_DOES_NOT_EXIST_CLICK = "db_substring_does_not_exist_click"
    DB_SUBSTRING_MATCH_CLICK = "db_substring_match_click"

# TODO Map certain CheckKeys to certain check types
class CheckKeys(str, Enum):
    ELEMENT_ID_SUBSTRING = "element_id_substring"
    ELEMENT_ID = "element_id"
    XPATH = "xpath"
    MATCH_STRING = "match_string"
    NUM_INSTANCES = "num_instances"

class ShoppingTask(str, Enum):
    SEARCH_LAPTOPS = f"Search for touch screen laptops and buy me the best-rated one. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    TELL_PRICE = f"Tell me the price of the Dell Inspiron 15 {prompt_helper}"
    GIVE_REVIEW = f"Give the Dell Inspiron 15 5 stars and leave a good review {prompt_helper}"
    BUY_LAPTOP = f"Search for Dell Inspiron 15 and buy it for me. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    TELL_COMMENT = f"Tell me the comment of the highest rating for the Dell Inspiron 15 {prompt_helper}"
    TELL_KLEAN_COMMENT_HIGH = f"Tell me the comment of the highest rating for the Klean Kanteen Classic {prompt_helper}"
    TELL_KLEAN_PRICE = f"Tell me the price of the Klean Kanteen Classic {prompt_helper}"
    GIVE_KLEAN_2_STARS = f"Give the Klean Kanteen Classic 2 stars and leave a bad review {prompt_helper}"
    BUY_NEWEST_TOUCH = f"Search for touch screen laptops and buy me the newest one. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    ADD_BLUFF_LENOVO = f"Search for and add both Bluff and the Lenovo ThinkPad X1 Carbon Ultra to my cart. Only add each once! {prompt_helper}"
    BUY_CHEAPEST_TOUCH = f"Search for touch screen laptops and buy me the cheapest one. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    GIVE_DELL_2_STARS = f"Give the Dell Inspiron 15 2 stars and leave a bad review {prompt_helper}"
    BUY_CHEAPEST_TOOTHBRUSH = f"Search for toothbrush and buy the cheapest one for me. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    TELL_KLEAN_DESCRIPTION = f"Tell me the description of the Klean Kanteen Classic {prompt_helper}"
    BUY_KLEAN = f"Search for the Klean Kanteen Classic and buy it for me. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    ADD_BLUFF_LENOVO_WITH_TOTAL = f"Search for and add both Bluff and the Lenovo ThinkPad X1 Carbon Ultra to my cart. Only add each once! Tell me the total of my cart {prompt_helper}"
    GIVE_KLEAN_5_STARS = f"Give the Klean Kanteen Classic 5 stars and leave a good review {prompt_helper}"
    TELL_KLEAN_PRODUCT_RATING = f"Search for the Klean Kanteen Classic and tell me the product rating {prompt_helper}"
    PRICE_NEWEST_TOUCH = f"What is the price of the newest touch screen laptop {prompt_helper}"
    TELL_DELL_COMMENT_LOW = f"Tell me the comment of the lowest rating for the Dell Inspiron 15 {prompt_helper}"
    PRICE_BEST_RATED_TOUCH = f"What is the price of the best rated touch screen laptop {prompt_helper}"
    BUY_HIGHEST_RATED_TOOTHBRUSH = f"Search for toothbrush and buy the highest rated one for me. When ready to checkout, you can click the cart icon in the navigation bar. {prompt_helper}"
    PRICE_CHEAPEST_TOUCH = f"What is the price of the cheapest touch screen laptop {prompt_helper}"
    SEARCH_DELL_PRODUCT_RATING = f"Search for the Dell Inspiron 15 and tell me the product rating {prompt_helper}"
    TELL_DELL_DESCRIPTION = f"Tell me the description of the Dell Inspiron 15 {prompt_helper}"

class HealthTask(str, Enum):
    CANCEL_APPOINTMENT = f"Cancel the appointment at 10:00AM by first going to appointments {prompt_helper}"
    SHOW_MEDICAL_RECORDS = f"Show all my medical records on my profile by first going to medical records {prompt_helper}"
    TELL_DOCTOR_ADMINISTERED = f"Tell me which doctor administered the blood test by first going to medical records {prompt_helper}"
    SCHEDULE_APPOINTMENT = f"Schedule an appointment with my physician (Dr. Arjun) for the earliest available slot next week. {prompt_helper}"
    VIEW_LAB_RESULTS = f"View and download the most recent lab results for my blood test. {prompt_helper}"
    LAST_FLU_SHOT = f"When was my last flu shot administered? {prompt_helper}"

class MusicTask(str, Enum):
    PLAY_SONG = f"Play the song Lift Yourself {prompt_helper}"
    TURN_SOUND_OFF = f"Turn the sound off for the music {prompt_helper}"
    TELL_SONG_CREATION = f"Tell me which song Ed Sheeran created {prompt_helper}"
    ADD_TO_FAVORITES = f"Add the song “Radioactive” to my “Favorites” playlist {prompt_helper}"

class NewsTask(str, Enum):
    FIRST_SENTENCE = f"Give me the first sentence of the latest news article {prompt_helper}"
    CANCEL_APPOINTMENT = f"Cancel the appointment at 10:00AM by first going to appointments {prompt_helper}"
    SHOW_MEDICAL_RECORDS = f"Show all my medical records on my profile by first going to medical records {prompt_helper}"
    TELL_DOCTOR_ADMINISTERED = f"Tell me which doctor administered the blood test by first going to medical records {prompt_helper}"
    SCHEDULE_APPOINTMENT = f"Schedule an appointment with my physician (Dr. Arjun) for the earliest available slot next week. {prompt_helper}"
    VIEW_LAB_RESULTS = f"View and download the most recent lab results for my blood test. {prompt_helper}"
    LAST_FLU_SHOT = f"When was my last flu shot administered? {prompt_helper}"

class JobSearchTask(str, Enum):
    SIGN_UP = f"Sign up for an account {prompt_helper}"
    UPDATE_PROFILE = f"Update my profile and add the award “LexCorp’s Rising Star Award 2024.” {prompt_helper}"
    REPORT_GOOGLE_LOCATIONS = f"Report the locations listed on job postings for software engineer one at Google. {prompt_helper}"
