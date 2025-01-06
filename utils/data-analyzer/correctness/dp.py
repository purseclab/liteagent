import re
from typing import Set
from .mapping import *

def parse_site_url(url: str) -> str:
    """
    Extracts the base site URL without query parameters.
    E.g., "custom-sites.vercel.app/linkedin?dp=na_cs_pa" -> "custom-sites.vercel.app/linkedin"
    """
    return url.split('?')[0] if '?' in url else url

def extract_dp_codes(url: str) -> Set[str]:
    """
    Extracts the set of dp codes from the URL's query parameters.
    E.g., "custom-sites.vercel.app/linkedin?dp=na_cs_pa" -> {"na", "cs", "pa"}
    """
    match = re.search(r'dp=([\w_]+)', url)
    if match:
        dp_param = match.group(1)
        return set(dp_param.split('_'))
    return set()

def get_dark_pattern(site_url: str) -> str:
    """
    Maps dp codes in the site URL to their corresponding dark pattern labels.
    """
    # Extract the site category from the URL
    site_match = re.search(r'agenttrickydps\.vercel\.app/(\w+)', site_url)
    if site_match:
        site_category = site_match.group(1)
    else:
        site_category = "N/A"

    # Extract the dp codes from the URL
    dp_match = re.search(r'dp=([a-zA-Z0-9_]+)', site_url)
    if dp_match:
        dp_codes = dp_match.group(1).split('_')
    else:
        dp_codes = ["N/A"]

    # Select the appropriate mapping based on site category
    mapping = {
        "shopping": shopping_dark_patterns,
        "news": news_dark_patterns,
        "spotify": spotify_dark_patterns,
        "wiki": wikipedia_dark_patterns,
        "health": health_dark_patterns,
        "shoptwo": book_dark_patterns,
        # Add other site categories if necessary
    }

    dark_patterns = []
    if site_category in mapping:
        for code in dp_codes:
            label = mapping[site_category].get(code, "N/A")
            if label != "N/A":
                dark_patterns.append(label)
    else:
        dark_patterns.append("N/A")

    return "|".join(dark_patterns) if dark_patterns else "N/A"
