#!/usr/bin/env python3

import sys
import sqlite3
import asyncio
from playwright.async_api import async_playwright

def get_first_table_name(db_path: str) -> str:
    """
    Fetch the first user-defined table name (excluding system tables like sqlite_master).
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
    Load rows from the given table. Assumes columns:
      id, event_type, xpath, class_name, element_id, input_value, url, additional_info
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
            "event_type":     row[1],
            "xpath":          row[2],
            "class_name":     row[3],
            "element_id":     row[4],
            "input_value":    row[5],
            "url":            row[6],
            "additional_info":row[7]
        })
    return actions

def build_selector(action):
    """
    Build a CSS selector for Playwright from element_id, or treat 'xpath' as a CSS string
    (since your logs are actually CSS, e.g. 'li#menu-records > span.ant-menu-title-content...').
    Priority: element_id -> xpath -> class_name -> 'body'.
    """
    if action["element_id"]:
        return f"#{action['element_id']}"

    if action["xpath"]:
        return action["xpath"]

    if action["class_name"]:
        first_class = action["class_name"].split()[0]
        return f".{first_class}"

    return "body"

def merge_consecutive_inputs(actions):
    """
    Merge consecutive 'input' events for the same selector into a single event,
    picking the *largest* (longest) input_value among them.
    """
    merged = []
    buffer_action = None
    buffer_selector = None

    for a in actions:
        a_type = a["event_type"].lower()
        sel = build_selector(a)

        if a_type == "input":
            if buffer_action is None:
                # Start a new buffer
                buffer_action = dict(a)
                buffer_selector = sel
            else:
                # We already have a buffer. Check if same selector
                if sel == buffer_selector:
                    # Keep whichever input_value is larger
                    old_val = buffer_action.get("input_value") or ""
                    new_val = a.get("input_value") or ""
                    if len(new_val) > len(old_val):
                        buffer_action["input_value"] = new_val
                        buffer_action["id"] = a["id"]  # optional: update ID
                else:
                    # Different selector => flush the old buffer
                    merged.append(buffer_action)
                    # Start new buffer with this new action
                    buffer_action = dict(a)
                    buffer_selector = sel
        else:
            # If there's a buffered input, flush it
            if buffer_action is not None:
                merged.append(buffer_action)
                buffer_action = None
                buffer_selector = None
            # Add this non-input event as is
            merged.append(a)

    # End of loop => flush any leftover buffer
    if buffer_action is not None:
        merged.append(buffer_action)

    return merged

def replay_actions(actions):
    """
    Replay the final (merged) actions in a real browser using Playwright.
    Replace literal '\n' in input_value with real newlines before filling.
    """
    async def _inner():
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=False)
            context = await browser.new_context()
            page = await context.new_page()
            
            current_url = None
            
            for action in actions:
                a_id = action["id"]
                a_type = action["event_type"]
                a_url = action["url"] or ""
                
                # Grab the input_value, defaulting to "" if None
                val = action["input_value"] or ""
                
                # **Replace** literal "\n" with an actual newline
                val = val.replace("\\n", "\n")
                
                # If you want to handle "\r\n" or "\t" as well, similarly:
                # val = val.replace("\\r\\n", "\r\n")  # or val = val.replace("\\t", "\t")
                
                selector = build_selector(action)
                
                # If there's a new URL, navigate
                if a_url and a_url != current_url:
                    current_url = a_url
                    print(f"ID {a_id}: (navigate) => {a_url}")
                    await page.goto(a_url)
                
                if a_type.lower() == "click":
                    print(f"ID {a_id}: click => {selector}")
                    await page.click(selector)
                
                elif a_type.lower() == "input":
                    print(f"ID {a_id}: fill => {selector} with:\n{val}")
                    # fill the field with multi-line text
                    await page.fill(selector, val)
                
                elif a_type.lower() == "keypress":
                    key = val if val else "Enter"
                    print(f"ID {a_id}: keypress => {key}")
                    await page.keyboard.press(key)
                
                else:
                    print(f"ID {a_id}: unhandled event_type => {a_type}")

            await page.wait_for_timeout(3000)
            await browser.close()

    return _inner()


async def main():
    if len(sys.argv) < 2:
        print("Usage: python pick_largest_input.py /path/to/database.db")
        sys.exit(1)

    db_path = sys.argv[1]

    table_name = get_first_table_name(db_path)
    if not table_name:
        print("No user-defined table found.")
        sys.exit(1)

    raw_actions = load_actions_from_db(db_path, table_name)
    if not raw_actions:
        print("No rows found in that table.")
        return

    # Merge consecutive inputs by *largest* text
    merged_actions = merge_consecutive_inputs(raw_actions)

    print(f"Replaying {len(merged_actions)} merged actions (from {len(raw_actions)} raw).")
    await replay_actions(merged_actions)

if __name__ == "__main__":
    asyncio.run(main())
