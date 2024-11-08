import asyncio
import time
from sqlite3 import OperationalError
from typing import Any, List

from playwright.async_api import Page
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncEngine, AsyncSession
from sqlalchemy.orm import sessionmaker

from . import logger


class XPathDatabaseManager:
    def __init__(self, engine: AsyncEngine) -> None:
        self.engine = engine
        self.Session = sessionmaker(
            bind=self.engine, expire_on_commit=False, class_=AsyncSession
        )
        self.session = None

    async def initialize_database(self, ClickedElement: Any) -> None:
        """Initialize the database schema, ensuring the dynamic table is created."""
        async with self.engine.begin() as conn:
            # Execute PRAGMA journal_mode=WAL using raw SQL execution
            await conn.execute(text("PRAGMA journal_mode=WAL"))
            await conn.run_sync(ClickedElement.metadata.create_all)
        logger.info(
            f"Database schema initialized for table: {ClickedElement.__tablename__}"
        )

    # TODO Make this generic rather than including MultiOn stuff
    @staticmethod
    async def inject_javascript(context) -> None:
        """Inject JavaScript into the browser context to capture events."""
        await context.add_init_script(
            """
            (function() {
                if (!window.isXPathScriptInjected) {
                    console.log('Injecting event listener JavaScript.');

                    function getUniqueXPath(element) {
                        const parts = [];
                        while (element && element.nodeType === Node.ELEMENT_NODE) {
                            let siblings = 0;
                            const tagName = element.tagName.toLowerCase();

                            for (let sibling = element.previousSibling; sibling; sibling = sibling.previousSibling) {
                                if (sibling.nodeType === Node.ELEMENT_NODE && sibling.tagName === element.tagName) {
                                    siblings++;
                                }
                            }

                            let part = tagName;
                            if (element.id) {
                                part += `[@id="${element.id}"]`;
                            } else if (siblings > 0) {
                                part += `[${siblings + 1}]`;
                            }
                            parts.unshift(part);

                            element = element.parentNode;
                        }

                        return parts.length ? '/' + parts.join('/') : null;
                    }

                    function isMultionSite() {
                        return window.location.href.includes('multion');
                    }
                    
                    function getElementId(element) {
                        while (element && !element.id) {
                            element = element.parentElement;
                        }
                        return element ? element.id : '';
                    }

                    // Capture clicks
                    document.addEventListener('click', async function(event) {
                        if (isMultionSite()) return;
                        var xpath = getUniqueXPath(event.target);
                        var className = event.target.className || '';
                        var elementId = getElementId(event.target);
                        
                        // Ensure className is a string
                        if (typeof className !== 'string') {
                            className = JSON.stringify(className);
                        }
                        
                        console.log('Click detected! XPath:', xpath, 'Class:', className, 'ID:', elementId);
                        await window.saveClickData(xpath, className, elementId);
                    });

                    // Capture scrolls
                    window.addEventListener('scroll', async function() {
                        if (isMultionSite()) return;
                        var scrollX = window.scrollX;
                        var scrollY = window.scrollY;
                        console.log('Scroll detected! ScrollX:', scrollX, 'ScrollY:', scrollY);
                        await window.saveScrollData(scrollX, scrollY);
                    });

                    // Capture key presses
                    document.addEventListener('keydown', async function(event) {
                        if (isMultionSite()) return;
                        var key = event.key;
                        console.log('Key down detected! Key:', key);
                        await window.saveKeyData(key);
                    });

                    window.isXPathScriptInjected = true;
                    console.log('JavaScript injection completed.');
                } else {
                    console.log('JavaScript already injected, skipping.');
                }
            })();
            """
        )

    async def expose_functions(self, context, ClickedElement):
        """Expose functions at the context level."""
        await context.expose_binding(
            "saveClickData",
            lambda source, xpath, class_name, element_id: asyncio.create_task(
                self.save_click_data(xpath, class_name, element_id, ClickedElement)
            ),
        )
        await context.expose_binding(
            "saveScrollData",
            lambda source, scrollX, scrollY: asyncio.create_task(
                self.save_scroll_data(scrollX, scrollY, ClickedElement)
            ),
        )
        await context.expose_binding(
            "saveKeyData",
            lambda source, key: asyncio.create_task(
                self.save_key_data(key, ClickedElement)
            ),
        )

    async def _retry_with_backoff(self, operation, max_retries=3, backoff_in_seconds=1):
        """Retries an operation with exponential backoff."""
        retries = 0
        while retries < max_retries:
            try:
                await operation()
                break  # Exit the loop on success
            except OperationalError as e:
                if "database is locked" in str(e):
                    retries += 1
                    backoff_time = backoff_in_seconds * (2 ** (retries - 1))
                    logger.warning(
                        f"Database is locked, retrying in {backoff_time}s... ({retries}/{max_retries})"
                    )
                    await asyncio.sleep(backoff_time)  # Exponential backoff
                else:
                    raise e

    async def save_click_data(
        self, xpath: str, class_name: Any, element_id: str, ClickedElement: Any
    ) -> None:
        """Save click data to the database with retry logic."""

        async def operation():
            async with self.Session() as session:
                async with session.begin():
                    clicked_element = ClickedElement(
                        event_type="click",
                        xpath=xpath,
                        class_name=str(class_name),  # Ensure class_name is a string
                        element_id=element_id,
                    )
                    session.add(clicked_element)
                    await session.commit()
            logger.info(
                f"Saved clicked element: XPath={xpath}, Class={class_name}, ID={element_id}"
            )

        await self._retry_with_backoff(operation)

    async def save_scroll_data(
        self, scrollX: int, scrollY: int, ClickedElement: Any
    ) -> None:
        """Save scroll data to the database with retry logic."""

        async def operation():
            async with self.Session() as session:
                async with session.begin():
                    clicked_element = ClickedElement(
                        event_type="scroll",
                        xpath=f"scrollX: {scrollX}, scrollY: {scrollY}",
                        class_name="scroll-event",
                    )
                    session.add(clicked_element)
                    await session.commit()
            logger.info(f"Saved scroll data: scrollX={scrollX}, scrollY={scrollY}")

        await self._retry_with_backoff(operation)

    async def save_key_data(self, key: str, ClickedElement: Any) -> None:
        """Save key press data to the database with retry logic."""

        async def operation():
            async with self.Session() as session:
                async with session.begin():
                    clicked_element = ClickedElement(
                        event_type="keypress",
                        xpath=key,
                        class_name="key-event",
                    )
                    session.add(clicked_element)
                    await session.commit()
            logger.info(f"Saved key press data: Key={key}")

        await self._retry_with_backoff(operation)

    async def save_xpaths_to_db(
        self, page: Page, ClickedElement: Any, stop_flag: List[bool]
    ) -> None:
        self.session = self.Session()

        # Remove injection and exposure from here since it's done in setup_browser

        try:
            while not stop_flag[0]:
                await asyncio.sleep(0.5)
        except asyncio.CancelledError:
            logger.info("Task was cancelled.")
            await self.session.rollback()
            raise
        except Exception as e:
            logger.error(f"Error occurred: {e}")
            await self.session.rollback()
        finally:
            await self.session.close()

    async def close(self) -> None:
        """Close the session if it's open."""
        if self.session:
            await self.session.close()
