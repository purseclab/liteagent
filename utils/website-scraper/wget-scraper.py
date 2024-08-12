import os
import csv
import sys
from urllib.parse import urlparse
import asyncio
import aiofiles
import subprocess


async def generate_wget_commands(file_path, output_dir, depth, commands_file):
    user_agent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
    async with aiofiles.open(file_path, "r") as input_file, aiofiles.open(
        commands_file, "w"
    ) as cmd_file:
        reader = csv.reader(await input_file.readlines())
        next(reader)  # Skip the header

        for row in reader:
            url = row[1]
            site_name = os.path.basename(urlparse(url).netloc)
            site_output_folder = os.path.join(output_dir, site_name)
            if not os.path.exists(site_output_folder):
                os.makedirs(site_output_folder)

            command = (
                f"wget --mirror --convert-links --adjust-extension "
                f"--page-requisites --no-parent --level={depth} "
                f"--user-agent='{user_agent}' '{url}' -P '{site_output_folder}'"
            )
            await cmd_file.write(command + "\n")


async def run_wget_command(command, timeout=300):
    process = await asyncio.create_subprocess_shell(
        command, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.STDOUT
    )

    try:
        while True:
            output = await process.stdout.readline()
            if output == b"" and process.returncode is not None:
                break
            if output:
                decoded_output = output.decode().strip()
                print(decoded_output)  # Print each line of wget output

        await process.wait()

        if process.returncode != 0:
            print(f"Command failed: {command}")
        else:
            print(f"Successfully completed: {command}")

    except asyncio.TimeoutError:
        process.kill()
        print(f"Command timed out and was killed: {command}")


async def run_parallel_download(commands_file):
    async with aiofiles.open(commands_file, "r") as file:
        commands = await file.readlines()

    tasks = [run_wget_command(command.strip()) for command in commands]
    await asyncio.gather(*tasks)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python scraper.py <depth>")
        sys.exit(1)

    max_depth = int(sys.argv[1])

    script_dir = os.path.dirname(os.path.abspath(__file__))
    script_dir = os.path.join(script_dir, "../" * 2, "data/synthetic")
    source_path = os.path.join(script_dir, "categorized-synthetic-sites.csv")
    output_dir = os.path.join(script_dir, "sites/ground-truth", "wget")
    commands_file = os.path.join(script_dir, "wget_commands.txt")

    asyncio.run(
        generate_wget_commands(source_path, output_dir, max_depth, commands_file)
    )
    asyncio.run(run_parallel_download(commands_file))
