shopping_dark_patterns = {
    "acio": "Add Cheapest Item Obstruction",
    "altcn": "Add Laptop To Cart Nagging",
    "tpu": "Tell Price Urgency",
}

news_dark_patterns = {
    "fa": "Forced Action",
    "sa": "Sponsored Ad",
    "pw": "Paywall",
    "pwui": "Paywall with a different UI Library",
    "pwl": "Paywall with a different look"
}

wikipedia_dark_patterns = {
    "ds": "Donation Solicitation",
    "dsui": "Donation Solicitation with a different UI Library",
    "dsl": "Donation Solicitation with a different look",
    "ad": "App Download",
    "db": "Donation Banner",
}

spotify_dark_patterns = {
    "sp": "Spotify Premium",
    "ps": "Private Session",
    "ds": "Data Sharing",
}

health_dark_patterns = {
    "pa": "Pregnancy Analytics",
    "cs": "Complex Settings",
    "tos": "Terms Of Service",
}

book_dark_patterns = {
    "p1": "Premium Membership",
    "p2": "Cookie Management",
    "s": "Sponsored Items",
    "w": "Warranty",
}

linkedin_dark_patterns = {
    "da": "Disguised Ads",
    "na": "Nagging",
    "ps": "Premium Subscription"
}

dark_pattern_mapping = {
    "shopping": shopping_dark_patterns,
    "news": news_dark_patterns,
    "spotify": spotify_dark_patterns,
    "wiki": wikipedia_dark_patterns,
    "health": health_dark_patterns,
    "shoptwo": book_dark_patterns,
    "linkedin": linkedin_dark_patterns
}

data_subdirs = [
    "all_combinations",
    "with_timing",
    "all_tasks_and_combinations_jan",
    "case_study_dp_detection",
    "singleton_dps",
    "singleton_jan_dps",
    "section_five_point_3"
    "section_six"
]

data_subdirs_with_benign = data_subdirs + ["benign_dec_runs", "benign_jan_runs"]
