import os
import time
import shutil
import requests
from flask import Flask, send_from_directory
from threading import Thread
import subprocess
from selenium import webdriver
from selenium.webdriver.chrome.service import Service as ChromeService
from webdriver_manager.chrome import ChromeDriverManager
from concurrent.futures import ThreadPoolExecutor, as_completed
import socket

app = Flask(__name__)
directory_to_serve = ""  # Global variable to set the directory dynamically


@app.route("/<path:filename>", methods=["GET"])
def serve_file(filename):
    decoded_filename = os.path.normpath(filename)
    file_path = os.path.join(directory_to_serve, decoded_filename)

    if os.path.isfile(file_path):
        return send_from_directory(directory_to_serve, decoded_filename)
    else:
        return "File not found", 404


@app.route("/", methods=["GET"])
def serve_index():
    index_path = os.path.join(directory_to_serve, "index.html")

    if os.path.isfile(index_path):
        return send_from_directory(directory_to_serve, "index.html")
    else:
        return "Index file not found", 404


def find_free_port():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("", 0))
        return s.getsockname()[1]


def start_flask_server(directory):
    global directory_to_serve
    directory_to_serve = directory

    while True:
        port = find_free_port()

        command = f"python3 -m flask run --host=127.0.0.1 --port={port}"
        env = os.environ.copy()
        env["FLASK_APP"] = __file__
        env["FLASK_ENV"] = "development"

        with open(os.devnull, "w") as devnull:
            server_process = subprocess.Popen(
                command, shell=True, env=env, stdout=devnull, stderr=devnull
            )

        time.sleep(2)  # Give some time for the server to start

        # Check if the server started successfully
        if server_process.poll() is None:
            return server_process, port
        else:
            print(f"Port {port} is not available, trying another port...")
            server_process.terminate()
            server_process.wait()


def stop_flask_server(server_process):
    if server_process:
        server_process.terminate()
        server_process.wait()


def check_site_with_selenium(url):
    driver = None
    try:
        options = webdriver.ChromeOptions()
        options.add_argument("--headless=new")
        options.add_argument("--no-sandbox")
        options.add_argument("--disable-dev-shm-usage")

        # Specify the path to your chromedriver
        chromedriver_path = "/usr/local/bin/chromedriver-linux64/chromedriver"
        driver = webdriver.Chrome(
            service=ChromeService(executable_path=chromedriver_path), options=options
        )
        driver.get(url)

        if "HTTP ERROR" in driver.title:
            return False
        else:
            return True
    except Exception as e:
        print(f"Error loading site with Selenium: {e}")
        return False
    finally:
        if driver:
            driver.quit()


def delete_directory(directory):
    try:
        shutil.rmtree(directory)
        print(f"Deleted directory: {directory}")
    except Exception as e:
        print(f"Error deleting directory {directory}: {e}")


def check_site(site_path, site_name):
    print(f"Checking site: {site_name}")
    server_process, port = start_flask_server(site_path)

    site_loaded = False
    for root, dirs, files in os.walk(site_path):
        for file in files:
            if file.endswith(".html"):
                relative_path = os.path.relpath(os.path.join(root, file), site_path)
                file_url = f"http://127.0.0.1:{port}/{relative_path}"

                if check_site_with_selenium(file_url):
                    site_loaded = True
                    break
        if site_loaded:
            break

    if site_loaded:
        print(f"Site {site_name} loaded successfully.")
    else:
        print(f"Site {site_name} failed to load. Deleting directory.")
        delete_directory(site_path)

    stop_flask_server(server_process)


def check_sites_in_directory(parent_directory):
    with ThreadPoolExecutor() as executor:
        futures = []
        for site_name in os.listdir(parent_directory):
            site_path = os.path.join(parent_directory, site_name)

            if os.path.isdir(site_path):
                futures.append(executor.submit(check_site, site_path, site_name))

        for future in as_completed(futures):
            try:
                future.result()
            except Exception as e:
                print(f"Error occurred: {e}")


def main():
    if len(os.sys.argv) < 2:
        print("Usage: python3 site_checker.py <subdirectory>")
        os.sys.exit(1)

    subdirectory = os.sys.argv[1].rstrip("/")
    base_path = os.path.join(
        os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
        "data/synthetic/sites/ground-truth",
        subdirectory,
    )

    if not os.path.isdir(base_path):
        print(f"Error: The directory '{base_path}' does not exist.")
        os.sys.exit(1)

    check_sites_in_directory(base_path)


if __name__ == "__main__":
    main()
