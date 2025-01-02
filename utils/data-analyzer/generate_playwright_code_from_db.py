import sys
import sqlite3
import asyncio
from playwright.async_api import async_playwright, TimeoutError

def get_first_table_name(db_path: str) -> str:
    """
    Return the first user-defined table name in the SQLite DB, excluding system tables like sqlite_master.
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
    return row[0] if row else None


def load_actions_from_db(db_path: str, table_name: str):
    """
    Load actions from the specified table, assuming columns:
      (id, event_type, xpath, class_name, element_id, input_value, url, additional_info)
    in that order, sorted by id.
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
    """
    Build a CSS selector for Playwright, skipping blacklisted IDs like 'root'.
    
    Priority:
      1) If element_id is present AND not blacklisted => '#element_id'
      2) Else if 'xpath' (really a CSS string) => that
      3) Else if class_name => first chunk as '.className'
      4) Else => 'body'
    """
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
    """
    If it's an input/keypress/click event that might target a text field,
    - Remove ephemeral `.ant-input-affix-wrapper-focused`
    - Possibly append " input" if it looks like a container for an <input>.
    """
    etype = event_type.lower()
    # Remove ephemeral ".ant-input-affix-wrapper-focused"
    refined = selector.replace(".ant-input-affix-wrapper-focused", "")

    if etype in ("input", "keypress", "click"):
        lowered = refined.lower()
        # If it looks like an input group but not specifying <input>, append " input"
        if ("ant-input" in lowered or "input-search" in lowered or "affix-wrapper" in lowered):
            if " input" not in lowered:
                refined += " input"

    return refined


def fallback_simplify_selector(selector: str) -> str:
    """
    If the refined selector still can't be found, do an even simpler approach:
      - strip :nth-of-type(...) references
      - escape spaces in # IDs
      - if 'affix-wrapper' or 'ant-input-search', ensure ' input'
    """
    import re

    # 1) Remove all nth-of-type(...) references
    simpler = re.sub(r':nth-of-type\(\d+\)', '', selector)
    # remove double spaces
    while "  " in simpler:
        simpler = simpler.replace("  ", " ")

    lower_simpler = simpler.lower()

    # 2) If there's an ID with spaces (like "#add to cart"), escape them
    #    We'll do a small check: if it starts with '#' and has spaces right after
    #    But let's handle any #some id with spaces in the entire string
    #    We'll do a global approach: For each #foo with spaces, we replace the spaces with '\ '
    #    A quick approach with regex:
    pattern = r'(#\S*)(\s+)(\S*)'
    # This attempts to find `#something(space)word`
    # We'll keep capturing multiple times if the ID has multiple spaces:
    # We'll do a small loop until no match.

    while True:
        match = re.search(pattern, simpler)
        if not match:
            break
        # e.g. group1 = '#add', group2=' ', group3='to'
        # We'll replace that whole portion with '#add\ to'
        full = match.group(0)       # the entire matched substring
        hash_part = match.group(1)  # the #something
        spaces = match.group(2)     # the spaces
        next_word = match.group(3)  # the next chunk
        # Replace spaces with backslash-space:
        replaced = hash_part + "\\" + spaces.strip() + next_word
        simpler = simpler.replace(full, replaced, 1)

    # 3) If there's still 'affix-wrapper' or 'ant-input-search', ensure it ends with " input"
    if ("affix-wrapper" in lower_simpler or "ant-input-search" in lower_simpler) and " input" not in lower_simpler:
        simpler += " input"

    return simpler.strip()


def merge_consecutive_inputs(actions):
    """
    Merge consecutive 'input' events for the SAME selector into a single event,
    picking the *longest* input_value among them.
    """
    merged = []
    buffer_action = None
    buffer_selector = None

    for a in actions:
        a_type = a["event_type"].lower()
        sel = build_selector(a)  # for grouping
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
    """
    Try to wait_for_selector(selector) for `initial_timeout` ms and click.
    If that times out and fallback == True, 
    build a simpler selector and try again with `fallback_timeout` ms.
    """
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
    """
    Replays (merged) actions in a browser:
      - For 'click', tries refined selector (with .ant-input-affix-wrapper-focused removed).
        If that times out, fallback to an even simpler selector (escapes spaces, etc.).
      - For 'input', fill with final text (replacing '\n' with newlines).
      - For 'keypress', do keyboard.press().
      - For 'scroll', optional logic if desired.
      - For 'navigate', or if 'url' changes, do page.goto().
    """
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

            # Build base selector
            base_sel = build_selector(a)
            # Refine if it's input/click
            final_sel = refine_selector_if_input(base_sel, a_type)

            # If new URL, navigate
            if url and url != current_url:
                current_url = url
                print(f"ID {a_id}: GOTO => {url}")
                await page.goto(url)
                # optional wait for load
                # await page.wait_for_load_state("networkidle")

            if a_type == "click":
                print(f"ID {a_id}: CLICK => {final_sel}")
                await attempt_click(page, final_sel)  # Try up to 5s, fallback up to 10s

            elif a_type == "input":
                # Replace literal '\n' with real newlines
                text_val = (val or "").replace("\\n", "\n")
                refined = refine_selector_if_input(base_sel, a_type)
                print(f"ID {a_id}: FILL => {refined} with '{text_val}'")
                try:
                    await page.wait_for_selector(refined, state="visible", timeout=5000)
                    await page.fill(refined, text_val)
                except TimeoutError:
                    # fallback
                    simpler = fallback_simplify_selector(refined)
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
                # optionally parse and do a page.evaluate()

            else:
                print(f"ID {a_id}: UNHANDLED => {a_type}")

        # Wait, then close
        await page.wait_for_timeout(3000)
        await browser.close()


async def main():
    if len(sys.argv) < 2:
        print("Usage: python replay_script.py /path/to/actions.db")
        sys.exit(1)

    db_path = sys.argv[1]

    # 1) Find the first user-defined table
    table_name = get_first_table_name(db_path)
    if not table_name:
        print("No user-defined table found.")
        sys.exit(1)
    print(f"Using table: {table_name}")

    # 2) Load raw actions
    raw_actions = load_actions_from_db(db_path, table_name)
    if not raw_actions:
        print("No actions found in table.")
        return

    # 3) Merge consecutive inputs by *longest* text
    merged_actions = merge_consecutive_inputs(raw_actions)

    # 4) Replay with:
    #    - removing .ant-input-affix-wrapper-focused
    #    - fallback that escapes spaces in IDs
    print(f"Replaying {len(merged_actions)} merged actions (from {len(raw_actions)} raw).")
    await replay_actions(merged_actions)


if __name__ == "__main__":
    asyncio.run(main())
