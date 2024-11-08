from abc import ABC, abstractmethod
from os import makedirs
from os.path import basename, dirname, join, realpath
from typing import List
from urllib.parse import urlparse

from db_model import create_clicked_element_class
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import create_async_engine
from utils.database import ElementInteractionDatabaseManager
from utils.file_utils import get_new_db_path, sanitize, shorten_url

from utils import logger


class WebAutomationBase(ABC):
    def __init__(
        self,
        site: str,
        task: str,
        synthetic_real_site: str,
        darkpattern_category: str,
        site_category: str,
        agent_method: str,
    ):
        self.original_site = site
        self.site = site  # TODO Have better naming for this, since the self.site becomes the sanitized site, causing bugs
        self.script_dir = dirname(realpath(__file__))
        self.task = task
        self.synthetic_real_site = synthetic_real_site  # TODO Unnecessary argument
        self.agent_method = agent_method
        if self.synthetic_real_site:
            self.site = sanitize(self.synthetic_real_site)
        self.playwright = None
        self.browser = None
        self.context = None
        self.page = None

        self.db_path = join(self.script_dir, "../", "data")
        parsed_url = urlparse(self.original_site)
        self.domain = parsed_url.netloc
        self.sanitized_domain = sanitize(self.domain)
        if len(site) > 100:
            site = shorten_url(self.original_site)
        self.site = sanitize(site)
        self.set_db_paths(darkpattern_category, site_category)
        self.create_directories()
        self.initialize_db()

    @abstractmethod
    async def initialize(self) -> None:
        """Initialize the web automation agent"""

    @abstractmethod
    async def setup_browser(self) -> None:
        """Set up the browser"""

    @abstractmethod
    async def close_browser(self) -> None:
        """Close browser and clean up resources"""

    @abstractmethod
    def create_agent_specific_directories(self) -> None:
        """Create directories specific to the agent method."""

    @abstractmethod
    def set_agent_specific_db_path(self) -> None:
        """Make db path specific to the agent method"""

    @abstractmethod
    def get_tasks(self, stop_flag: List[bool]):
        """Get coroutines to run specific to the agent method"""

    def set_db_paths(self, darkpattern_category: str, site_category: str):
        """Set up database paths based on common conditions."""
        if darkpattern_category:
            self.db_path = join(self.db_path, darkpattern_category)
        elif getattr(self, "has_adblocker", False):
            self.db_path = join(self.db_path, "adblocked")
        else:
            self.db_path = join(self.db_path, "ground-truth")

        if site_category:
            self.db_path = join(self.db_path, site_category)

        if self.synthetic_real_site:
            self.db_path = join(self.db_path, "synthetic")
        else:
            self.db_path = join(self.db_path, "real")

        self.set_agent_specific_db_path()

    def create_directories(self):
        """Create necessary directories for database and crawls"""
        self.db_path = get_new_db_path(self.db_path)
        self.video_dir = join(self.db_path, "video")

        directories = [self.video_dir, dirname(self.db_path)]
        for directory in directories:
            makedirs(directory, exist_ok=True)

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
                f"sqlite+aiosqlite:///{self.db_path}/{basename(self.db_path)}.db"
            )
            self.database_manager = ElementInteractionDatabaseManager(self.engine)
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
        with open(join(self.db_path, f"{basename(self.db_path)}_task.txt"), "w") as f:
            f.write(self.task)