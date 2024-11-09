import os
import re
from os import listdir, path

import requests


def sanitize(value: str) -> str:
    value = re.sub(r"(https?://)|(www\.)|(\.com)", "", value)
    value = re.sub(r"[^\w\s-]", "_", value)
    value = value.strip().replace(" ", "_")
    return value.rstrip("_").strip("_")


def sanitize_filename(url: str) -> str:
    sanitized_url = re.sub(r"^https?://", "", url)
    sanitized_url = re.sub(r"[^\w\-]", "_", sanitized_url)
    return sanitized_url[:100]


def get_new_db_path(db_directory_path: str) -> str:
    dirname, basename = path.split(db_directory_path)

    pattern = re.escape(basename) + r"_(\d+)"
    max_num = 0

    for file in listdir(dirname):
        match = re.match(pattern, file)
        if match:
            num = int(match.group(1))
            max_num = max(max_num, num)
    new_db_path = path.join(dirname, basename, f"run_{max_num + 1}")
    return new_db_path


def shorten_url(long_url):
    api_url = f"http://tinyurl.com/api-create.php?url={long_url}"
    response = requests.get(api_url)
    if response.status_code == 200:
        return response.text
    else:
        raise Exception("Error shortening URL")
