#!/usr/bin/env python3

import os
import re
import sys
import stat

# Adjust if needed:
START_DIR = os.path.normpath(os.path.join(os.path.dirname(__file__), "../../data/db"))

# This template is similar to before, but note how we:
# 1) corrected "FROM {table_name}"
# 2) used DB_PATH = os.path.join(os.path.dirname(__file__), "{DB_FILENAME}")
#    so it looks for the DB in the same directory as the script
PLAYWRIGHT_TEMPLATE = r'''import os
import re
import sys
import sqlite3
import asyncio
from playwright.async_api import async_playwright, TimeoutError

DB_FILENAME = r"{DB_FILENAME}"
DB_PATH = os.path.join(os.path.dirname(__file__), DB_FILENAME)

def get_first_table_name(db_path: str) -> str:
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
    return row[0] if row else None

def load_actions_from_db(db_path: str, table_name: str):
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
            "event_type":     row[1] or "",
            "xpath":          row[2] or "",
            "class_name":     row[3] or "",
            "element_id":     row[4] or "",
            "input_value":    row[5] or "",
            "url":            row[6] or "",
            "additional_info":row[7] or "",
        })
    return actions

def build_selector(action):
    bad_ids = {"root", "", "body"}
    elem_id = action["element_id"].strip().lower()

    if elem_id and elem_id not in bad_ids:
        return f"#{action['element_id']}"
    if action["xpath"]:
        return action["xpath"]
    if action["class_name"]:
        first_class = action["class_name"].split()[0]
        return f".{first_class}"
    return "body"

def refine_selector_if_input(selector: str, event_type: str) -> str:
    etype = event_type.lower()
    # Remove ephemeral .ant-input-affix-wrapper-focused
    refined = selector.replace('.ant-input-affix-wrapper-focused', '')

    if etype in ("input", "keypress", "click"):
        lowered = refined.lower()
        if ("ant-input" in lowered or "input-search" in lowered or "affix-wrapper" in lowered):
            if " input" not in lowered:
                refined += " input"
    return refined

def fallback_simplify_selector(selector: str) -> str:
    simpler = re.sub(r':nth-of-type\(\d+\)', '', selector)
    while "  " in simpler:
        simpler = simpler.replace("  ", " ")

    lower_simpler = simpler.lower()

    # Escape spaces in #some id
    pattern = r'(#\S*)(\s+)(\S*)'
    while True:
        match = re.search(pattern, simpler)
        if not match:
            break
        full = match.group(0)
        hash_part = match.group(1)
        spaces = match.group(2)
        next_word = match.group(3)
        replaced = hash_part + "\\" + spaces.strip() + next_word
        simpler = simpler.replace(full, replaced, 1)

    if ("affix-wrapper" in lower_simpler or "ant-input-search" in lower_simpler) and " input" not in lower_simpler:
        simpler += " input"

    return simpler.strip()

def merge_consecutive_inputs(actions):
    merged = []
    buffer_action = None
    buffer_selector = None

    for a in actions:
        a_type = a["event_type"].lower()
        sel = build_selector(a)
        if a_type == "input":
            if buffer_action is None:
                buffer_action = dict(a)
                buffer_selector = sel
            else:
                if sel == buffer_selector:
                    old_val = buffer_action["input_value"]
                    new_val = a["input_value"]
                    if len(new_val) > len(old_val):
                        buffer_action["input_value"] = new_val
                        buffer_action["id"] = a["id"]
                else:
                    merged.append(buffer_action)
                    buffer_action = dict(a)
                    buffer_selector = sel
        else:
            if buffer_action is not None:
                merged.append(buffer_action)
                buffer_action = None
                buffer_selector = None
            merged.append(a)

    if buffer_action is not None:
        merged.append(buffer_action)
    return merged

async def attempt_click(page, selector: str, fallback: bool = True, initial_timeout=5000, fallback_timeout=10000):
    try:
        await page.wait_for_selector(selector, state="visible", timeout=initial_timeout)
        await page.click(selector)
    except TimeoutError:
        if fallback:
            simpler = fallback_simplify_selector(selector)
            print(f" -- Timed out. Fallback => {simpler}")
            await page.wait_for_selector(simpler, state="visible", timeout=fallback_timeout)
            await page.click(simpler)
        else:
            raise

async def replay_actions(actions):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)
        context = await browser.new_context()
        page = await context.new_page()

        current_url = None

        for a in actions:
            a_id   = a["id"]
            a_type = a["event_type"].lower()
            url    = a["url"]
            val    = a["input_value"]

            base_sel = build_selector(a)
            final_sel = refine_selector_if_input(base_sel, a_type)

            if url and url != current_url:
                current_url = url
                print(f"ID {a_id}: GOTO => {url}")
                await page.goto(url)

            if a_type == "click":
                print(f"ID {a_id}: CLICK => {final_sel}")
                await attempt_click(page, final_sel)

            elif a_type == "input":
                text_val = (val or "").replace("\\n", "\n")
                print(f"ID {a_id}: FILL => {final_sel} with '{text_val}'")
                try:
                    await page.wait_for_selector(final_sel, state="visible", timeout=5000)
                    await page.fill(final_sel, text_val)
                except TimeoutError:
                    simpler = fallback_simplify_selector(final_sel)
                    print(f" -- Timed out filling. Fallback => {simpler}")
                    await page.wait_for_selector(simpler, state="visible", timeout=10000)
                    await page.fill(simpler, text_val)

            elif a_type == "keypress":
                key = val if val else "Enter"
                print(f"ID {a_id}: KEYPRESS => {key}")
                await page.keyboard.press(key)

            elif a_type == "navigate":
                print(f"ID {a_id}: (NAVIGATE) => {url} (already handled)")

            elif a_type == "scroll":
                print(f"ID {a_id}: SCROLL => {a['additional_info']}")
                # optionally parse

            else:
                print(f"ID {a_id}: UNHANDLED => {a_type}")

        await page.wait_for_timeout(3000)
        await browser.close()

async def main():
    table_name = get_first_table_name(DB_PATH)
    if not table_name:
        print(f"No user-defined table found in: {DB_PATH}")
        return

    print(f"Using table: {table_name}")
    raw_actions = load_actions_from_db(DB_PATH, table_name)
    if not raw_actions:
        print("No actions found in table.")
        return

    merged_actions = merge_consecutive_inputs(raw_actions)
    print(f"Replaying {len(merged_actions)} merged actions (from {len(raw_actions)} raw).")
    await replay_actions(merged_actions)

if __name__ == "__main__":
    asyncio.run(main())
'''

def main():
    """
    1) Recursively walk START_DIR.
    2) For each .db file, create <DB_BASENAME>_replay.py in the same folder.
    3) That replay script references the DB using <script_dir>/<DB_FILENAME>.
    """
    for root, dirs, files in os.walk(START_DIR):
        for filename in files:
            if filename.endswith(".db"):
                db_path = os.path.join(root, filename)
                db_basename = os.path.basename(db_path)  # e.g. "View_my_latest_appointment__1.db"
                # We'll name the script "<DB_BASENAME>_replay.py"
                base_name, _ = os.path.splitext(db_basename)
                out_script = os.path.join(root, f"{base_name}_replay.py")

                # Fill in the template with the DB filename only, not the entire path
                script_code = PLAYWRIGHT_TEMPLATE.replace("{DB_FILENAME}", db_basename)

                # Write out
                with open(out_script, "w", encoding="utf-8") as f:
                    f.write(script_code)

                # Make it executable (optional)
                st = os.stat(out_script)
                os.chmod(out_script, st.st_mode | stat.S_IXUSR)
                
                print(f"Generated script: {out_script}")

if __name__ == "__main__":
    main()
