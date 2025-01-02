#!/usr/bin/env python3

import os
import re
import sys
import asyncio
from playwright.async_api import async_playwright

"""
Usage:
  python add_assertions_rerun.py /path/to/source_dir

What it does:
  1) Recursively find all '*_commands.py' in 'source_dir'.
  2) For each file, read lines. We interpret lines that look like:
        await page.methodName(args)
     e.g. 'await page.goto("...")', 'await page.click("...")', etc.

  3) We open a Playwright browser, and *execute* each action line in real-time so you see it in the browser.
  4) After each action line, we ask if you want to insert an assertion line (e.g. 'assert page.url == "..."').
     If yes:
       - We insert that assertion into our in-memory list of lines *right after* the action.
       - Then we re-run *all lines from the start*, including the newly inserted assertion, to check if it passes right now.
         If it fails (AssertionError), you'll see the error. You can then choose to keep or remove it (we show an interactive prompt).
  5) At the end, we rename the old file to .bak, write out the new lines with your inserted assertions.
"""

# A regex to match lines like:
#   <indent>await page.<methodName>(<args>)
# capturing:
#   group(1) = leading indentation (e.g. '    ')
#   group(2) = methodName (e.g. 'goto', 'click', 'fill', 'press' etc.)
#   group(3) = argument string inside parentheses (e.g. '"#selector", "text"')
ACTION_REGEX = re.compile(r'^(\s*)await\s+page\.(\w+)\((.*)\)\s*$')

def find_commands_files(root: str):
    """
    Recursively walk 'root' and return all paths ending in '_commands.py'.
    """
    matches = []
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if fn.endswith("_commands.py"):
                matches.append(os.path.join(dirpath, fn))
    return matches

async def replay_lines_in_memory(lines, browser):
    """
    Re-run lines from the top in a *fresh* context + page, so we see if an assertion passes now.
    We do a naive parse:
      - If it's an action line, we do it in the browser.
      - If it's an assertion line (starts with 'assert'), we run that in Python scope with 'page' in context.
    Returns True if no assertion fails, False if an assertion fails.
    """
    context = await browser.new_context()
    page = await context.new_page()

    # We'll define a simple function that attempts to interpret a line 
    # (either an action or an assertion).
    # We keep 'page' in scope so that 'assert page.url == ...' etc. can be exec'd.
    # This is a naive approach; real code might do more robust parsing.

    local_env = {"page": page}
    # local_env also can have e.g. "assert" if we want to override built-in, but let's keep it simple.

    for line in lines:
        line_stripped = line.strip()
        if not line_stripped:
            continue

        # Is it an action?
        m = ACTION_REGEX.match(line)
        if m:
            method_name = m.group(2)     # e.g. 'goto'
            args_str = m.group(3)       # e.g. '"https://example.com"'
            await run_playwright_action(page, method_name, args_str)
        elif line_stripped.startswith("assert "):
            # It's an assertion
            try:
                exec(line_stripped, {}, local_env)  # This runs 'assert page.url == "..."' 
            except AssertionError:
                await page.close()
                await context.close()
                return False
            except Exception as e:
                print(f"[WARN] Some error while executing assertion '{line_stripped}': {e}")
                # We'll treat this like a fail, or we can skip. 
                # Let's treat it as fail for now:
                await page.close()
                await context.close()
                return False
        else:
            # Some other line we ignore
            pass

    # If we get here, no assertion failed
    await page.close()
    await context.close()
    return True

async def run_playwright_action(page, method_name: str, args_str: str):
    """
    A naive approach: parse the args with eval(...) and call page.<methodName>(*parsed_args).
    We handle typical methods: goto, click, fill, press, wait_for_timeout, etc.
    """
    try:
        call_args = eval(f"({args_str})")
    except:
        call_args = ()

    if not isinstance(call_args, tuple):
        call_args = (call_args,)

    if method_name == "goto":
        await page.goto(*call_args)

    elif method_name == "click":
        await page.click(*call_args)

    elif method_name == "fill":
        await page.fill(*call_args)

    elif method_name == "press":
        await page.press(*call_args)

    elif method_name == "hover":
        await page.hover(*call_args)

    elif method_name == "type":
        # e.g. `await page.type("#input", "some text")`
        await page.type(*call_args)

    elif method_name == "wait_for_timeout":
        # e.g. `await page.wait_for_timeout(3000)`
        await page.wait_for_timeout(*call_args)

    else:
        # fallback
        print(f"[WARN] Unrecognized method {method_name}, skipping actual run.")
        pass

async def process_file(file_path: str, browser):
    """
    1) Read lines from file_path into memory.
    2) Create a fresh context/page. Then interpret line by line:
       - If it's an action line, run it so user sees it. Then ask if we want an assertion after it.
         If yes, insert 'assert something' line in memory, then re-run from top to see if it passes now.
         If it fails, ask user if keep or remove.
    3) After done, rename old file, write new lines.
    """
    print(f"\n=== Processing {file_path} ===")

    with open(file_path, "r", encoding="utf-8") as f:
        original_lines = f.readlines()

    # We'll keep a 'lines_in_memory' list that we can modify (insert assertions).
    lines_in_memory = original_lines[:]
    changed = False

    # We'll interpret each line in a real-time session. 
    # But each time we add a new assertion line, we re-run from top.
    context = await browser.new_context()
    page = await context.new_page()
    local_env = {"page": page}

    # We'll iterate with an index. Because we may sometimes insert new lines 
    # while we go. We need to skip them or not. We'll do a while loop approach.
    i = 0
    while i < len(lines_in_memory):
        line = lines_in_memory[i]
        line_stripped = line.strip()

        # If it's an action line
        m = ACTION_REGEX.match(line)
        if m:
            print(f"\nAction line: {line_stripped}")
            method_name = m.group(2)
            args_str = m.group(3)
            # Attempt to run it in the current session
            try:
                await run_playwright_action(page, method_name, args_str)
            except Exception as e:
                print(f"[WARN] Running action failed: {e}")

            # Then ask about assertion
            ans = input("Insert an assertion after this action? [y/n] ").strip().lower()
            if ans == "y":
                # user provides the assertion
                assertion_text = input('Enter your assertion (e.g. `assert page.url == "..."`): ')
                # Insert that line right after i
                indent = m.group(1)  # leading spaces
                inserted_line = indent + assertion_text + "\n"
                lines_in_memory.insert(i+1, inserted_line)
                changed = True

                # Now we re-run from the top to check if it passes
                print("[INFO] Re-running from the top to test the new assertion.")
                success = await replay_lines_in_memory(lines_in_memory, browser)
                if not success:
                    print("[ERROR] The newly inserted assertion failed!")
                    keep_ans = input("Do you want to keep this assertion anyway? [y/n] ").strip().lower()
                    if keep_ans == "n":
                        # remove it
                        lines_in_memory.pop(i+1)
                        changed = True
                        print("[INFO] Assertion removed.")
                    else:
                        print("[INFO] Assertion kept (but it fails!).")

                # Because we inserted a line at i+1, let's not skip it. We'll just move i forward
                # We'll continue from the next action. So i += 1 to skip the newly inserted line.
                i += 1
        i += 1

    await page.close()
    await context.close()

    if not changed:
        print("No new assertions added to this file.")
        return

    # rename old file
    backup_path = file_path + ".bak"
    os.rename(file_path, backup_path)
    print(f"[INFO] Created backup: {backup_path}")

    with open(file_path, "w", encoding="utf-8") as f:
        f.writelines(lines_in_memory)

    print(f"[INFO] Updated {file_path} with newly inserted assertions.")

async def main_async(source_dir):
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=False)

        files = find_commands_files(source_dir)
        if not files:
            print("[INFO] No '_commands.py' files found.")
            return

        print(f"[INFO] Found {len(files)} file(s) to process.")
        for fp in sorted(files):
            await process_file(fp, browser)

        await browser.close()

def main():
    if len(sys.argv) < 2:
        print("Usage: python add_assertions_rerun.py /path/to/source_dir")
        sys.exit(1)

    source_dir = sys.argv[1]
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Not a directory: {source_dir}")
        sys.exit(1)

    asyncio.run(main_async(source_dir))

if __name__ == "__main__":
    main()
