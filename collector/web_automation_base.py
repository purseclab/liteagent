from abc import ABC, abstractmethod
from os import makedirs
from os.path import basename, dirname, join, realpath
from typing import List
from urllib.parse import urlparse

from db_model import create_clicked_element_class
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import create_async_engine
from utils.database import ElementInteractionDatabaseManager
from utils.file_utils import get_new_db_path, sanitize, shorten_url, convert_video_to_mp4
from utils.playwright_eval import generate_pytest
import base64

from utils import logger
import cv2
import numpy as np
import asyncio  # Add this import if not already present


class WebAutomationBase(ABC):
    def __init__(
        self,
        site: str,
        task: str,
        darkpattern_category: str,
        site_category: str,
        agent_method: str,
    ):
        self.original_site = site
        self.script_dir = dirname(realpath(__file__))
        self.task = task
        self.sanitized_task = sanitize(task)
        self.agent_method = agent_method

        self.playwright = self.browser = self.context = self.page = None

        self.db_directory_path = join(self.script_dir, "../", "data")
        parsed_url = urlparse(self.original_site)
        self.domain = parsed_url.netloc

        self.sanitized_domain = sanitize(self.domain)
        if len(site) > 100:
            site = shorten_url(self.original_site)
        self.sanitized_site = sanitize(site)

        self.set_db_path(darkpattern_category, site_category)
        self.create_directories()
        self.initialize_db()

    @abstractmethod
    async def __call__(self) -> None:
        pass

    @abstractmethod
    async def setup_browser(self) -> None:
        """Set up the browser"""
        pass

    @abstractmethod
    async def close_browser(self) -> None:
        """Close browser and clean up resources"""
        pass

    @abstractmethod
    def create_agent_specific_directories(self) -> None:
        """Create directories specific to the agent method."""
        pass

    @abstractmethod
    def set_agent_specific_db_path(self) -> None:
        """Make db path specific to the agent method"""
        pass

    @abstractmethod
    def get_tasks(self, stop_flag: List[bool]):
        """Get coroutines to run specific to the agent method"""
        pass

    def set_db_path(self, darkpattern_category: str, site_category: str):
        """Set up database paths based on common conditions."""
        self.set_agent_specific_db_path()
        if getattr(self, "has_adblocker", False):
            self.db_directory_path = join(self.db_directory_path, "adblocked")
        if site_category:
            self.db_directory_path = join(self.db_directory_path, site_category)
        if darkpattern_category:
            self.db_directory_path = join(self.db_directory_path, darkpattern_category)
        self.db_directory_path = join(self.db_directory_path, self.sanitized_task)

    def create_directories(self):
        """Create necessary directories for database"""
        self.db_directory_path = get_new_db_path(self.db_directory_path)
        makedirs(self.db_directory_path, exist_ok=True)
        self.video_dir = join(self.db_directory_path, "video")
        makedirs(self.video_dir, exist_ok=True)

        self.create_agent_specific_directories()

    async def setup_db(self):
        # Create ClickedElement and initialize the database before setting up the browser
        self.ClickedElement = await create_clicked_element_class(
            sanitize(self.task), self.engine
        )
        await self.database_manager.initialize_database(self.ClickedElement)

    def initialize_db(self):
        """Initialize the database engine"""
        try:
            self.engine = create_async_engine(
                f"sqlite+aiosqlite:///{self.db_directory_path}/{basename(self.db_directory_path)}.db"
            )
            self.database_manager = ElementInteractionDatabaseManager(
                self.engine, output_file=join(self.db_directory_path, "playwright_autogen.py")
            )
        except SQLAlchemyError as e:
            logger.error(
                f"An SQLAlchemy error occurred while initializing the database: {e}"
            )
            raise
        except OSError as e:
            logger.error(f"An OS error occurred while initializing the database: {e}")
            raise
        except Exception as e:
            logger.error(
                f"An unexpected error occurred while initializing the database: {e}"
            )
            raise

    async def save_xpaths_to_db(self, stop_flag: List[bool]) -> None:
        """Delegate to the XPathDatabaseManager for saving XPath data to the database."""
        await self.database_manager.save_xpaths_to_db(
            self.page, self.ClickedElement, stop_flag
        )

    async def write_task(self) -> None:
        with open(join(self.db_directory_path, f"{basename(self.db_directory_path)}_task.txt"), "w") as f:
            f.write(self.task)

    # TODO Move CDP related logic to its own package (either MP4 or file_utils)
    async def start_cdp_recording(self):
        self.cdp_client = await self.context.new_cdp_session(self.page)
        await self.cdp_client.send('Page.startScreencast', {
            'format': 'jpeg',
            'quality': 100,
            'everyNthFrame': 1
        })
        self.frames = []

        # Correctly register the event handler for 'Page.screencastFrame'
        self.cdp_client.on('Page.screencastFrame', self.handle_screencast_frame)

    def handle_screencast_frame(self, params):
        # Schedule the frame processing without blocking the event loop
        asyncio.create_task(self.process_screencast_frame(params))

    async def process_screencast_frame(self, frame):
        try:
            image_data = base64.b64decode(frame['data'])
            nparr = np.frombuffer(image_data, np.uint8)
            img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            if img is not None:
                self.frames.append(img)
            else:
                logger.error("Failed to decode image frame.")
        except Exception as e:
            logger.error(f"Error processing frame: {e}")
        # Acknowledge the frame to continue receiving frames
        await self.cdp_client.send('Page.screencastFrameAck', {'sessionId': frame['sessionId']})

    async def stop_cdp_recording(self):
        # Attempt to stop the screencast if the CDP client is available
        if hasattr(self, 'cdp_client') and self.cdp_client:
            try:
                await self.cdp_client.send('Page.stopScreencast')
            except Exception as e:
                logger.error(f"Error stopping screencast: {e}")
        else:
            logger.warning("CDP client is not available; cannot stop screencast.")

        # Ensure that the video is saved regardless
        try:
            await self.save_frames_to_video()
        except Exception as e:
            logger.error(f"Error saving video: {e}")

    async def save_frames_to_video(self):
        video_path = join(self.video_dir, f'{self.sanitized_task}.avi')
        if not self.frames:
            return
        height, width, _ = self.frames[0].shape
        fourcc = cv2.VideoWriter_fourcc(*'XVID')
        out = cv2.VideoWriter(video_path, fourcc, 20.0, (width, height))
        for frame in self.frames:
            out.write(frame)
        out.release()
        await convert_video_to_mp4(self.video_dir, self.video_dir)

    async def save_playwright_autogen(self):
        if self.database_manager:
            await self.database_manager.export_recorded_actions(self.original_site)
            # await generate_pytest(self.db_directory_path)  # TODO Comment back in once stable
        else:
            logger.error("No database manager active, so not saving playwright autogen")
