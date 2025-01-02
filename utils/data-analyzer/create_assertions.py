#!/usr/bin/env python3

import os
import re
import sys
import asyncio
from playwright.async_api import async_playwright

"""
Usage:
  python add_assertions_rerun.py /path/to/source_dir

Key points:
  1) Recursively find '*_commands.py'.
  2) For each file, read lines in memory, interpret lines that look like
        await page.<method>(<args>)
     e.g. `await page.goto("...")`.
  3) We run them in a real browser (headless=False).
  4) After each action line, we prompt if we want to insert an assertion.
     If yes, we insert it in memory, then re-run from top to see if it passes now.
     If it fails and user says "no" to keep the assertion, we remove it but also
       "rewind" our pointer so we replay the same action line again.
"""

ACTION_REGEX = re.compile(r'^(\s*)await\s+page\.(\w+)\((.*)\)\s*$')


def find_commands_files(root: str):
    """
    Recursively find all '*_commands.py' in 'root'.
    """
    matches = []
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if fn.endswith("_commands.py"):
                matches.append(os.path.join(dirpath, fn))
    return matches


async def run_playwright_action(page, method_name: str, args_str: str):
    """
    A naive approach that tries to parse `args_str` with eval(...) and calls
    a few recognized methods on 'page'.
    Expand as needed.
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
    elif method_name == "wait_for_timeout":
        await page.wait_for_timeout(*call_args)
    else:
        print(f"[WARN] Unrecognized method {method_name}, skipping actual run.")


async def replay_lines_in_memory(lines, browser):
    """
    Re-run lines from top in a fresh context/page, returning True if no assertion fails,
    or False if any fails.
    We interpret lines that match ACTION_REGEX as calls, and lines starting with 'assert ' 
    as Python asserts.
    """
    context = await browser.new_context()
    page = await context.new_page()

    local_env = {"page": page}

    for line in lines:
        line_stripped = line.strip()
        if not line_stripped:
            continue

        m = ACTION_REGEX.match(line)
        if m:
            method_name = m.group(2)
            args_str = m.group(3)
            try:
                await run_playwright_action(page, method_name, args_str)
            except Exception as e:
                print(f"[WARN] Execution error on line '{line_stripped}': {e}")
        elif line_stripped.startswith("assert "):
            # we attempt the assertion in Python
            try:
                exec(line_stripped, {}, local_env)
            except AssertionError:
                await context.close()
                return False
            except Exception as e:
                print(f"[WARN] Error in assertion '{line_stripped}': {e}")
                await context.close()
                return False

    await context.close()
    return True


async def process_file(file_path: str, browser):
    """
    Read lines, do a line-by-line run:
      - if action line, run it in the current session
      - ask about assertion
      - if yes, insert assertion, re-run from top
        if fail -> user can choose to keep or remove
        if remove -> we 'rewind' so we re-do the same action line
    """
    print(f"\n=== Processing {file_path} ===")

    with open(file_path, "r", encoding="utf-8") as f:
        lines_in_memory = f.readlines()

    changed = False

    # We'll keep a single context/page for "real-time" first pass
    # If we want to re-run from the top, we close+create fresh
    context = await browser.new_context()
    page = await context.new_page()
    local_env = {"page": page}

    i = 0
    while i < len(lines_in_memory):
        line = lines_in_memory[i]
        line_stripped = line.strip()
        m = ACTION_REGEX.match(line)
        if m:
            print(f"\nAction line: {line_stripped}")
            method_name = m.group(2)
            args_str = m.group(3)

            # run it for real-time demonstration
            try:
                await run_playwright_action(page, method_name, args_str)
            except Exception as e:
                print(f"[WARN] Real-time run error: {e}")

            ans = input("Insert an assertion after this action? [y/n] ").strip().lower()
            if ans == "y":
                indent = m.group(1)
                assertion_text = input("Enter your assertion (e.g. `assert page.url == \"...\"`): ")
                new_line = indent + assertion_text + "\n"
                lines_in_memory.insert(i+1, new_line)
                changed = True

                print("[INFO] Re-running from top to test the new assertion now...")
                success = await replay_lines_in_memory(lines_in_memory, browser)
                if not success:
                    print("[ERROR] The newly inserted assertion failed!")
                    keep_ans = input("Keep this failing assertion anyway? [y/n] ").strip().lower()
                    if keep_ans == "n":
                        # remove it
                        lines_in_memory.pop(i+1)
                        print("[INFO] Assertion removed.")
                        # We want to "rewind" to re-do the same action line
                        # so we do i -= 1. But careful not to go below 0.
                        i -= 1
                        if i < 0:
                            i = 0
                    else:
                        print("[INFO] Assertion kept (but it fails).")
                        # We'll move on
                        i += 1
                else:
                    print("[INFO] Assertion passed!")
                    # We proceed. We skip the newly inserted line, so i += 1
                    i += 1
        i += 1

    await page.close()
    await context.close()

    if changed:
        backup_path = file_path + ".bak"
        os.rename(file_path, backup_path)
        with open(file_path, "w", encoding="utf-8") as f:
            f.writelines(lines_in_memory)
        print(f"[INFO] Updated {file_path} with new assertions. Backup at: {backup_path}")
    else:
        print("[INFO] No new assertions added.")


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
