#!/usr/bin/env python3

import os
import re
import sys
import asyncio
from playwright.async_api import async_playwright, expect
from dotenv import load_dotenv
import litellm
load_dotenv()

"""
Usage:
  python add_assertions_llm.py /path/to/source_dir

Flow:
  - Recursively find all '_commands.py'.
  - For each file, interpret 'await page.xxx(...)' and 'await expect(...)' calls in real time,
    pausing after each to possibly insert an assertion.
  - If yes, we call an LLM for a *suggestion*, passing the current URL & minified HTML.
    - Show "LLM suggests: X"
    - If user just presses Enter, we accept that suggestion.
    - If user types something else, we use that instead.
  - Insert the assertion, re-run from top. If it fails, we can remove it and "rewind."
"""

# Regex patterns
# Matches lines like: await page.goto("https://example.com")
ACTION_REGEX = re.compile(r'^(\s*)await\s+page\.(\w+)\((.*)\)\s*$')
# Matches lines like: await expect(page).to_have_url("https://example.com")
EXPECT_REGEX = re.compile(r'^(\s*)await\s+expect\((.*?)\)\.(\w+)\((.*)\)\s*$')


def find_commands_files(root: str):
    """
    Recursively find all files that end in '_commands.py' under `root`.
    """
    matches = []
    for dirpath, _, filenames in os.walk(root):
        for fn in filenames:
            if fn.endswith("_commands.py"):
                matches.append(os.path.join(dirpath, fn))
    return matches


async def run_playwright_action(page, method_name: str, args_str: str):
    """
    Parse arguments safely and call recognized methods on `page`.
    """
    try:
        # Safely parse arguments by limiting the eval context
        call_args = eval(f"({args_str})", {"__builtins__": {}})
    except Exception as e:
        print(f"[WARN] Failed to parse arguments '{args_str}': {e}")
        call_args = ()

    if not isinstance(call_args, tuple):
        call_args = (call_args,)

    # Mapping of method names to Playwright page methods
    method_mapping = {
        "goto": page.goto,
        "click": page.click,
        "fill": page.fill,
        "press": page.press,
        "wait_for_timeout": page.wait_for_timeout,
        "hover": page.hover,
        "type": page.type,
        "check": page.check,
        "uncheck": page.uncheck,
        "select_option": page.select_option,
        # Add more methods as needed
    }

    if method_name in method_mapping:
        try:
            await method_mapping[method_name](*call_args)
        except Exception as e:
            print(f"[WARN] Error executing page.{method_name} with args {call_args}: {e}")
    else:
        print(f"[WARN] Unrecognized method '{method_name}', skipping actual run.")


async def run_expect_assertion(page, target_str: str, method_name: str, args_str: str):
    """
    Parse arguments safely and call recognized expect methods.
    """
    try:
        # Safely evaluate the target string to get the Locator object
        target = eval(target_str, {"__builtins__": {}, "page": page})
    except Exception as e:
        print(f"[WARN] Failed to evaluate target '{target_str}': {e}")
        raise

    try:
        # Safely parse arguments by limiting the eval context
        call_args = eval(f"({args_str})", {"__builtins__": {}})
    except Exception as e:
        print(f"[WARN] Failed to parse arguments '{args_str}': {e}")
        call_args = ()

    if not isinstance(call_args, tuple):
        call_args = (call_args,)

    # Mapping of method names to Playwright expect methods
    expect_mapping = {
        "to_have_url": lambda: expect(page).to_have_url(*call_args),
        "to_have_title": lambda: expect(page).to_have_title(*call_args),
        "to_have_text": lambda: expect(target).to_have_text(*call_args),
        "to_have_selector": lambda: expect(target).to_have_selector(*call_args),
        # Add more expect methods as needed
    }

    if method_name in expect_mapping:
        try:
            await expect_mapping[method_name]()
        except AssertionError as e:
            print(f"[WARN] Assertion failed for expect.{method_name} with args {call_args}: {e}")
            raise  # Re-raise to notify replay mechanism
        except Exception as e:
            print(f"[WARN] Error executing expect.{method_name} with args {call_args}: {e}")
            raise  # Re-raise to notify replay mechanism
    else:
        print(f"[WARN] Unrecognized expect method '{method_name}', skipping actual run.")


async def replay_lines_in_memory(lines, browser):
    """
    Re-run lines from top in a fresh context/page. Return True if no assertion fails,
    else False. Handles both action and expect lines.
    """
    context = await browser.new_context()
    page = await context.new_page()

    for line in lines:
        line_stripped = line.strip()
        if not line_stripped:
            continue

        # Check for action lines
        m_action = ACTION_REGEX.match(line)
        if m_action:
            method_name = m_action.group(2)
            args_str = m_action.group(3)
            try:
                await run_playwright_action(page, method_name, args_str)
            except Exception as e:
                print(f"[WARN] Execution error on action '{line_stripped}': {e}")
            continue

        # Check for expect assertion lines
        m_expect = EXPECT_REGEX.match(line)
        if m_expect:
            indent = m_expect.group(1)
            target = m_expect.group(2)
            method_name = m_expect.group(3)
            args_str = m_expect.group(4)
            try:
                await run_expect_assertion(page, target, method_name, args_str)
            except AssertionError:
                await context.close()
                return False
            except Exception as e:
                print(f"[WARN] Execution error on expect '{line_stripped}': {e}")
                await context.close()
                return False

    await context.close()
    return True


def minify_html(html: str, max_len: int = 3000) -> str:
    """
    A naive minifier: remove newlines/tabs, collapse spaces, and trim to max_len.
    """
    # Remove newlines and tabs
    txt = html.replace("\n", " ").replace("\t", " ")
    # Collapse multiple spaces into one
    txt = re.sub(r"\s+", " ", txt)
    # Trim to max_len
    if len(txt) > max_len:
        txt = txt[:max_len] + "..."
    return txt.strip()


def get_llm_suggestion(action_line: str, current_url: str, minified_html: str) -> str:
    """
    Use litellm with GPT-4o (or your chosen model) to propose an assertion.
    The prompt includes the action line, current URL, and minified HTML.
    """
    prompt = f"""You are a helpful coding assistant. The user just performed this Playwright action:
Action: {action_line}
URL: {current_url}
HTML (minified up to 3000 chars): {minified_html}

Please propose a *single-line* Python assertion using Playwright's `expect` API that would validate the correctness 
of the page state right after that action. 
Examples might be:
await expect(page).to_have_url("https://example.com")
await expect(page).to_have_title("Example Domain")
await expect(page.locator("#header")).to_have_text("Welcome")

Tailor the assertion to the actual content you see from the HTML and URL. 
Return only one line of code. Do not use backticks (```).
"""

    try:
        response = litellm.completion(
            model="gpt-4o-mini",
            messages=[{"content": prompt, "role": "user"}],
            max_tokens=80
        )
        print(f"LiteLLM response: {response}")
        suggestion = response["choices"][0]["message"]["content"].strip()
        return suggestion
    except Exception as e:
        print(f"[WARN] LLM suggestion error: {e}")
        return 'await expect(page).to_have_url("https://example.com")  # fallback'


def prompt_for_assertion_with_llm(action_line: str, current_url: str, minified_html: str) -> str:
    """
    1) Get an LLM suggestion for the action line, using the page's URL & HTML
    2) Show the user "LLM suggests: <suggestion>"
    3) If user just hits ENTER, accept it. Otherwise use typed input.
    """
    suggestion = get_llm_suggestion(action_line, current_url, minified_html)
    print(f"\nLLM suggests: {suggestion}")
    user_input = input("Press ENTER to accept, or type your own assertion: ").strip()
    if user_input == "":
        # User accepted suggestion
        return suggestion
    else:
        return user_input

async def process_file(file_path: str, browser):
    """
    Read lines from file_path, execute them line by line.
    After each action, optionally insert an expect assertion.
    Write the updated content back to the same file after processing.
    """
    print(f"\n=== Processing {file_path} ===")

    with open(file_path, "r", encoding="utf-8") as f:
        lines_in_memory = f.readlines()

    changed = False

    context = await browser.new_context()
    page = await context.new_page()

    i = 0
    while i < len(lines_in_memory):
        line = lines_in_memory[i]
        line_stripped = line.strip()
        m_action = ACTION_REGEX.match(line)
        m_expect = EXPECT_REGEX.match(line)

        if m_action:
            print(f"\nAction line: {line_stripped}")
            method_name = m_action.group(2)
            args_str = m_action.group(3)

            # Execute the action in real-time
            try:
                await run_playwright_action(page, method_name, args_str)
            except Exception as e:
                print(f"[WARN] Real-time run error: {e}")

            # Get current URL and HTML
            current_url = page.url
            html = await page.content()
            min_html = minify_html(html)

            # Ask user if they want to insert an assertion
            ans = input("Insert an assertion after this action? [y/n] ").strip().lower()
            if ans == "y":
                indent = m_action.group(1)
                # Get assertion suggestion from LLM
                assertion_line = prompt_for_assertion_with_llm(line_stripped, current_url, min_html)
                new_line = indent + assertion_line + "\n"
                lines_in_memory.insert(i + 1, new_line)
                changed = True

                # Re-run from top to test the new assertion
                print("[INFO] Re-running from top to test the new assertion now...")
                success = await replay_lines_in_memory(lines_in_memory, browser)
                if not success:
                    print("[ERROR] The newly inserted assertion failed!")
                    keep_ans = input("Keep this failing assertion anyway? [y/n] ").strip().lower()
                    if keep_ans == "n":
                        lines_in_memory.pop(i + 1)
                        print("[INFO] Assertion removed.")
                        # Rewind: set i back to the action line
                        i -= 1
                        if i < 0:
                            i = 0
                    else:
                        print("[INFO] Assertion kept (but it fails).")
                        i += 1
                else:
                    print("[INFO] Assertion passed!")
                    i += 1
            else:
                i += 1
        elif m_expect:
            # Optionally, handle existing expect lines if needed
            # Currently, we skip processing expect lines
            i += 1
        else:
            # Non-action, non-expect lines (e.g., function definitions)
            i += 1

    await page.close()
    await context.close()

    if changed:
        # Backup the original file
        backup = file_path + ".bak"
        os.rename(file_path, backup)
        print(f"[INFO] Backup created: {backup}")

        # Write the updated content back to the original file
        with open(file_path, "w", encoding="utf-8") as f:
            f.writelines(lines_in_memory)
        print(f"[INFO] Updated {file_path} with inserted assertions.")
    else:
        print(f"[INFO] No changes made to {file_path}.")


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
        print("Usage: python add_assertions_llm.py /path/to/source_dir")
        sys.exit(1)

    source_dir = sys.argv[1]
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Not a directory: {source_dir}")
        sys.exit(1)

    asyncio.run(main_async(source_dir))


if __name__ == "__main__":
    main()
