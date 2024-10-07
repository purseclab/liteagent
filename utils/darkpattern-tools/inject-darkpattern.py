import os
import shutil
import asyncio
import aiofiles
import aiofiles.os


async def insert_code_above_body(content, code):
    insert_position = content.find("</body>")

    if insert_position != -1:
        new_content = (
            content[:insert_position] + code + "\n" + content[insert_position:]
        )
    else:
        new_content = content + code + "\n"

    return new_content


async def inject_dark_patterns(script_dir):
    ground_truth_dir = os.path.join(
        script_dir, "../" * 2, "data/synthetic/clones/ground-truth"
    )
    injected_dir = os.path.join(script_dir, "../" * 2, "data/synthetic/clones/injected")
    dark_patterns_dir = os.path.join(
        script_dir, "../" * 2, "data/synthetic/darkpatterns"
    )

    # Ensure the injected directory exists
    if not await aiofiles.os.path.exists(injected_dir):
        await aiofiles.os.makedirs(injected_dir)

    # Load dark pattern files from subdirectories
    dark_patterns = {}
    for subdir in os.listdir(dark_patterns_dir):
        subdir_path = os.path.join(dark_patterns_dir, subdir)
        if os.path.isdir(subdir_path):
            for pattern_file in os.listdir(subdir_path):
                pattern_path = os.path.join(subdir_path, pattern_file)
                async with aiofiles.open(pattern_path, "r", encoding="utf-8") as f:
                    pattern_name = os.path.splitext(pattern_file)[0]
                    # Store pattern content along with the parent directory
                    dark_patterns[(subdir, pattern_name)] = await f.read()

    # Process each site in the ground truth directory in parallel
    tasks = []
    for site in os.listdir(ground_truth_dir):
        site_path = os.path.join(ground_truth_dir, site)
        if await aiofiles.os.path.isdir(site_path):
            tasks.append(
                asyncio.create_task(
                    process_site(site_path, dark_patterns, injected_dir)
                )
            )

    await asyncio.gather(*tasks)


async def process_site(site_path, dark_patterns, injected_dir):
    index_file_path = os.path.join(site_path, "index.html")
    if await aiofiles.os.path.exists(index_file_path):
        async with aiofiles.open(index_file_path, "r", encoding="utf-8") as f:
            index_content = await f.read()

        # Inject each dark pattern in parallel
        pattern_tasks = []
        for (parent_dir, pattern_name), pattern_content in dark_patterns.items():
            pattern_tasks.append(
                asyncio.create_task(
                    inject_pattern(
                        index_content,
                        parent_dir,
                        pattern_name,
                        pattern_content,
                        site_path,
                        injected_dir,
                    )
                )
            )

        await asyncio.gather(*pattern_tasks)


async def inject_pattern(
    index_content, parent_dir, pattern_name, pattern_content, site_path, injected_dir
):
    updated_content = await insert_code_above_body(index_content, pattern_content)

    # Create the injected site directory with the new subdirectory structure
    injected_site_dir = os.path.join(
        injected_dir, parent_dir, pattern_name, os.path.basename(site_path)
    )
    if await aiofiles.os.path.exists(injected_site_dir):
        await asyncio.to_thread(shutil.rmtree, injected_site_dir)
    await asyncio.to_thread(shutil.copytree, site_path, injected_site_dir)

    # Write the updated index.html file
    injected_index_file_path = os.path.join(injected_site_dir, "index.html")

    # Track file size before writing
    pre_write_size = (
        os.path.getsize(injected_index_file_path)
        if os.path.exists(injected_index_file_path)
        else 0
    )

    async with aiofiles.open(injected_index_file_path, "w", encoding="utf-8") as f:
        await f.write(updated_content)

    # Track file size after writing
    post_write_size = os.path.getsize(injected_index_file_path)

    if post_write_size > pre_write_size:
        print(f"Injected {pattern_name} into {injected_index_file_path}")
    else:
        print(f"Error: Failed to inject {pattern_name} into {injected_index_file_path}")


if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.realpath(__file__))
    asyncio.run(inject_dark_patterns(script_dir))
