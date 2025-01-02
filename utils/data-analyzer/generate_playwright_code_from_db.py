import sys
import sqlite3
import asyncio
from playwright.async_api import async_playwright


def get_first_table_name(db_path: str) -> str:
    """
    Fetch the first user-defined table name in the given SQLite database
    (excluding system tables like sqlite_master).
    Returns the table name, or None if no such table exists.
    """
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT name
        FROM sqlite_master
        WHERE type='table'
          AND name NOT LIKE 'sqlite_%'
        ORDER BY name
        LIMIT 1
    """)
    row = cursor.fetchone()
    conn.close()
    
    if row:
        return row[0]
    return None


def load_actions_from_db(db_path: str, table_name: str):
    """
    Loads rows from the given table in the SQLite database, matching your column structure:
    
        CREATE TABLE "..." (
            "id"             INTEGER NOT NULL PRIMARY KEY,
            "event_type"     VARCHAR(50) NOT NULL,
            "xpath"          VARCHAR(250),        -- Actually stores CSS in your example
            "class_name"     VARCHAR(250),
            "element_id"     VARCHAR(250),
            "input_value"    VARCHAR(250),
            "url"            VARCHAR(500),
            "additional_info" VARCHAR(500)
        );

    Returns a list of dictionaries with those fields.
    """
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    query = f"""
        SELECT 
            id, 
            event_type, 
            xpath, 
            class_name, 
            element_id, 
            input_value, 
            url, 
            additional_info
        FROM "{table_name}"
        ORDER BY id
    """
    cursor.execute(query)
    rows = cursor.fetchall()
    conn.close()

    actions = []
    for row in rows:
        actions.append({
            "id":             row[0],
            "event_type":     row[1],  # e.g. "click", "input", "keypress", etc.
            "xpath":          row[2],  # but actually CSS in your logs
            "class_name":     row[3],
            "element_id":     row[4],
            "input_value":    row[5],
            "url":            row[6],
            "additional_info":row[7]
        })
    return actions


def build_selector(action):
    """
    Given a row with 'element_id', 'xpath', and possibly 'class_name',
    build the best possible CSS selector for Playwright.

    Priority:
      1. If element_id is present => use '#the_id'
      2. Else if we have something in 'xpath' => interpret it as a *CSS selector* (not real XPath).
      3. Else if we have class_name => use '.className'
      4. Otherwise => fallback to 'body' or a universal fallback.
    """
    # 1) If an element_id exists, prefer that
    if action["element_id"]:
        return f"#{action['element_id']}"

    # 2) If the 'xpath' column is filled, treat it as a *CSS* selector
    #    (since your logs show stuff like 'li#menu-records > span...' which is CSS)
    if action["xpath"]:
        return action["xpath"]

    # 3) If there's a class_name, use the first chunk as a CSS class
    if action["class_name"]:
        # If class_name has spaces, pick the first token
        first_class = action["class_name"].split()[0]
        return f".{first_class}"

    # 4) Fallback
    return "body"


async def replay_actions(actions):
    """
    Uses Playwright (async API) to open a browser and replay actions in sequence.
    Adjust logic for event_type => Playwright calls as needed.
    """
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        context = await browser.new_context()
        page = await context.new_page()

        current_url = None

        for action in actions:
            a_id       = action["id"]
            a_type     = action["event_type"]
            url        = action["url"] or ""
            selector   = build_selector(action)
            input_val  = action["input_value"] or ""
            addl_info  = action["additional_info"] or ""

            # If there's a URL and it's different from the current one, navigate to it
            if url and url != current_url:
                current_url = url
                print(f"ID {a_id}: (navigate) => {url}")
                await page.goto(url)

            # Now handle the event by type:
            if a_type.lower() == "click":
                print(f"ID {a_id}: click => {selector}")
                await page.click(selector)

            elif a_type.lower() == "input":
                # Option A: fill the field completely with input_value
                print(f"ID {a_id}: fill => {selector} with '{input_val}'")
                await page.fill(selector, input_val)

                # Option B (commented out) to type incrementally:
                # await page.click(selector)
                # await page.keyboard.type(input_val)

            elif a_type.lower() == "keypress":
                # 'input_value' might hold the key name, e.g. 'Enter', 'Backspace', 'A', etc.
                key = input_val if input_val else "Enter"
                print(f"ID {a_id}: keypress => {key}")
                await page.keyboard.press(key)

            else:
                print(f"ID {a_id}: unhandled event_type => {a_type} | additional_info={addl_info}")

        # Pause so we can see the final state, then close
        await page.wait_for_timeout(3000)
        await browser.close()


async def main():
    if len(sys.argv) < 2:
        print("Usage: python replay_first_table.py /path/to/database.db")
        sys.exit(1)

    db_path = sys.argv[1]

    # 1) Find the first user-defined table
    table_name = get_first_table_name(db_path)
    if not table_name:
        print("No user-defined (non-system) tables found in the database.")
        sys.exit(1)

    print(f"Found table: {table_name}")

    # 2) Load actions from that table
    actions = load_actions_from_db(db_path, table_name)
    if not actions:
        print(f"No rows found in table '{table_name}'.")
        return

    # 3) Replay them
    await replay_actions(actions)


if __name__ == "__main__":
    asyncio.run(main())
