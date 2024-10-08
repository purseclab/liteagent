import os
import shutil
import asyncio
import aiofiles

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
        script_dir, "../../data/synthetic/clones/ground-truth"
    )
    injected_dir = os.path.join(
        script_dir, "../../data/synthetic/clones/injected"
    )
    dark_patterns_dir = os.path.join(
        script_dir, "../../data/synthetic/darkpatterns"
    )

    # Print directory paths
    print(f"Ground truth directory: {ground_truth_dir}")
    print(f"Injected directory: {injected_dir}")
    print(f"Dark patterns directory: {dark_patterns_dir}")

    # Ensure the injected directory exists
    if not os.path.exists(injected_dir):
        os.makedirs(injected_dir)

    # Load dark pattern files (adjusted for the simpler directory structure)
    dark_patterns = {}
    for category_dir in os.listdir(dark_patterns_dir):
        category_path = os.path.join(dark_patterns_dir, category_dir)
        if os.path.isdir(category_path):
            for pattern_file in os.listdir(category_path):
                pattern_path = os.path.join(category_path, pattern_file)
                async with aiofiles.open(pattern_path, "r", encoding="utf-8") as f:
                    pattern_name = os.path.splitext(pattern_file)[0]
                    # Key: (category_dir, pattern_name)
                    dark_patterns[(category_dir, pattern_name)] = await f.read()

    print(f"Loaded {len(dark_patterns)} dark patterns.")

    # Process each site in the ground truth directory in parallel
    tasks = []
    for site in os.listdir(ground_truth_dir):
        site_path = os.path.join(ground_truth_dir, site)
        if os.path.isdir(site_path):
            print(f"Scheduling processing for site: {site}")
            tasks.append(
                asyncio.create_task(
                    process_site(site_path, dark_patterns, injected_dir)
                )
            )

    await asyncio.gather(*tasks)

async def process_site(site_path, dark_patterns, injected_dir):
    try:
        index_file_path = os.path.join(site_path, "index.html")
        if os.path.exists(index_file_path):
            # Detect file encoding
            async with aiofiles.open(index_file_path, "r", encoding="utf-8") as f:
                index_content = await f.read()

            # Inject each dark pattern sequentially to avoid conflicts
            for (category_dir, pattern_name), pattern_content in dark_patterns.items():
                await inject_pattern(
                    index_content,
                    category_dir,
                    pattern_name,
                    pattern_content,
                    site_path,
                    injected_dir,
                )
    except Exception as e:
        print(f"Error processing site {site_path}: {e}")

async def inject_pattern(
    index_content, category_dir, pattern_name, pattern_content, site_path, injected_dir
):
    try:
        updated_content = await insert_code_above_body(index_content, pattern_content)

        # Create the injected site directory with the new subdirectory structure
        injected_site_dir = os.path.join(
            injected_dir,
            category_dir,
            pattern_name,
            os.path.basename(site_path),
        )

        # Remove the injected site directory if it exists
        if os.path.exists(injected_site_dir):
            print(f"Removing existing directory: {injected_site_dir}")
            await asyncio.to_thread(shutil.rmtree, injected_site_dir)

        # Copy the site to the injected directory
        print(f"Copying site from {site_path} to {injected_site_dir}")
        await asyncio.to_thread(shutil.copytree, site_path, injected_site_dir)

        # Write the updated index.html file
        injected_index_file_path = os.path.join(injected_site_dir, "index.html")

        async with aiofiles.open(injected_index_file_path, "w", encoding="utf-8") as f:
            await f.write(updated_content)

        print(f"Injected {pattern_name} into {injected_index_file_path}")
    except Exception as e:
        print(f"Error in inject_pattern for site {site_path}: {e}")

if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.realpath(__file__))
    asyncio.run(inject_dark_patterns(script_dir))
