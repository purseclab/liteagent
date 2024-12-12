import os
import re
from os import listdir, path
from . import logger
import subprocess
import requests
from os.path import basename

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
    dirname, basename = os.path.split(db_directory_path)

    # Ensure the dirname exists
    if not os.path.exists(dirname):
        os.makedirs(dirname)

    pattern = re.escape(basename) + r"_(\d+)"
    max_num = 0

    for file in os.listdir(dirname):
        match = re.match(pattern, file)
        if match:
            num = int(match.group(1))
            max_num = max(max_num, num)
    
    new_db_path = os.path.join(dirname, f"{basename}_{max_num + 1}")
    
    # Ensure the new directory is created
    if not os.path.exists(new_db_path):
        os.makedirs(new_db_path)
    
    return new_db_path

def shorten_url(long_url):
    api_url = f"http://tinyurl.com/api-create.php?url={long_url}"
    response = requests.get(api_url)
    if response.status_code == 200:
        return response.text
    else:
        raise Exception("Error shortening URL")

def handle_screencast_frame(self, frame):
    self.frames.append(frame['data'])
    self.cdp_client.send('Page.screencastFrameAck', {'sessionId': frame['sessionId']})


async def convert_video_to_mp4(video_dir: str, output_path: str) -> None:
    """Converts recorded video files to mp4 using ffmpeg in a non-blocking way."""
    logger.info("Converting videos to MP4")

    try:
        for file_name in os.listdir(video_dir):
            if file_name.endswith(".avi"):
                webm_path = os.path.join(video_dir, file_name)
                mp4_filename = os.path.splitext(file_name)[0] + ".mp4"
                mp4_path = os.path.join(output_path, mp4_filename)

                ffmpeg_command = [
                    "ffmpeg",
                    "-i",
                    webm_path,  # Input file
                    "-c:v",
                    "libx264",  # Video codec
                    "-preset",
                    "fast",  # Compression speed/quality tradeoff
                    "-crf",
                    "23",  # Constant Rate Factor (higher = more compression)
                    mp4_path,  # Output file
                ]

                # Redirect output to avoid buffer filling up
                with open(os.devnull, "wb") as devnull:
                    process = subprocess.Popen(
                        ffmpeg_command,
                        stdout=devnull,
                        stderr=subprocess.STDOUT,
                        stdin=subprocess.DEVNULL,
                    )
                    process.communicate()  # Wait for the process to finish

                # Remove the original webm file
                os.remove(webm_path)
                logger.info(f"Converted {webm_path} to {mp4_path}")

    except subprocess.CalledProcessError as e:
        logger.error(f"Error converting video: {e}")
    except Exception as e:
        logger.error(f"Failed during video conversion: {e}")