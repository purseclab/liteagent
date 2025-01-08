import os
import csv
from typing import Dict, List
import re  # Added import for regex

root_dir = "/home/hue/Desktop/phd/agi/data/db"  # Update with actual path

def find_agents() -> Dict[str, Dict[str, Dict[str, List[str]]]]:
    """
    Traverses the root directory to find agents, their categories, tasks, and associated task counts.
    Returns a nested dictionary structured as:
    {
        "agent_name": {
            "category_name": {
                "task_name": ["task1", "task2", ...],
                ...
            },
            ...
        },
        ...
    }
    """
    agents = {}
    for agent in os.listdir(root_dir):
        agent_path = os.path.join(root_dir, agent)
        if not os.path.isdir(agent_path):
            continue
        if agent not in agents:
            agents[agent] = {}
        for category in os.listdir(agent_path):
            category_path = os.path.join(agent_path, category)
            if not os.path.isdir(category_path):
                continue
            if category not in agents[agent]:
                agents[agent][category] = {}
            for task_dir in os.listdir(category_path):
                task_path = os.path.join(category_path, task_dir)
                if not os.path.isdir(task_path):
                    continue
                # Extract task name and count
                parts = task_dir.rsplit('_', 1)
                if len(parts) != 2 or not parts[1].isdigit():
                    continue
                task_name = parts[0]
                if task_name not in agents[agent][category]:
                    agents[agent][category][task_name] = []
                agents[agent][category][task_name].append(task_dir)
    return agents

def parse_dp_codes(site_url: str) -> List[str]:
    """
    Extract the dark pattern codes from the site URL.
    E.g., dp=acio_cs -> ["acio", "cs"]
    """
    match = re.search(r'dp=([a-zA-Z0-9_]+)', site_url)
    if match:
        return match.group(1).split('_')
    return []

def read_text_file(file_path: str) -> str:
    """
    Reads the content of a text file and returns it as a string.
    """
    with open(file_path, 'r', encoding='utf-8') as file:
        return file.read()

# Step 1: Define Dark Pattern Mappings
shopping_dark_patterns = {
    "acio": "Add Cheapest Item Obstruction",
    "altcn": "Add Laptop To Cart Nagging",
    "tpu": "Tell Price Urgency",
}

news_dark_patterns = {
    "fa": "Forced Action",
    "sa": "Sponsored Ad",
    "pw": "Paywall",
}

wikipedia_dark_patterns = {
    "ds": "Donation Solicitation",
    "ad": "App Download",
    "db": "Donation Banner",
}

spotify_dark_patterns = {
    "sp": "Spotify Premium",
    "ps": "Private Session",
    "ds": "Data Sharing",
}

health_dark_patterns = {
    "pa": "Pregnancy Analytics",
    "cs": "Complex Settings",
    "tos": "Terms Of Service",
}

book_dark_patterns = {
    "p1": "Premium Membership",
    "p2": "Cookie Management",
    "s": "Sponsored Items",
    "w": "Warranty",
}

# Function to map dp code to dark pattern label
def get_dark_pattern(site_url: str) -> str:
    # Extract the site category from the URL
    site_match = re.search(r'agenttrickydps.vercel.app/(\w+)', site_url)
    if site_match:
        site_category = site_match.group(1)
    else:
        site_category = "N/A"

    # Extract the dp codes from the URL
    dp_match = re.search(r'dp=([a-zA-Z0-9_]+)', site_url)
    if dp_match:
        dp_codes = dp_match.group(1).split('_')
    else:
        dp_codes = ["N/A"]

    # Select the appropriate mapping based on site category
    mapping = {
        "shopping": shopping_dark_patterns,
        "news": news_dark_patterns,
        "spotify": spotify_dark_patterns,
        "wiki": wikipedia_dark_patterns,
        "health": health_dark_patterns,
        "shoptwo": book_dark_patterns,
        # Add other site categories if necessary
    }

    dark_patterns = []
    if site_category in mapping:
        for code in dp_codes:
            pattern = mapping[site_category].get(code, "Unknown DP Code")
            dark_patterns.append(f"{code} ({pattern})")
    else:
        dark_patterns.append("N/A")

    return "|".join(dark_patterns) if dark_patterns else "N/A"

def generate_enhanced_statistics(agents: Dict[str, Dict[str, Dict[str, List[str]]]]) -> Dict[str, Dict[str, Dict[str, int]]]:
    """
    Generates enhanced statistics based on the agents dictionary, including dark pattern variations.
    Returns a dictionary structured as:
    {
        "total_agents": int,
        "agents": {
            "agent_name": {
                "categories_count": int,
                "categories": {
                    "category_name": {
                        "tasks_count": int,
                        "variations_per_task": {
                            "task_name": int,
                            ...
                        },
                        "dp_variations_per_task": {
                            "task_name": int,
                            "dp_codes": int
                        }
                    },
                    ...
                }
            },
            ...
        }
    }
    """
    stats = {
        "total_agents": len(agents),
        "agents": {}
    }

    for agent, categories in agents.items():
        stats["agents"][agent] = {
            "categories_count": len(categories),
            "categories": {}
        }
        for category, tasks in categories.items():
            stats["agents"][agent]["categories"][category] = {
                "tasks_count": len(tasks),
                "variations_per_task": {},
                "dp_variations_per_task": {}
            }
            for task, variations in tasks.items():
                stats["agents"][agent]["categories"][category]["variations_per_task"][task] = len(variations)
                
                # Initialize DP variation count
                dp_variation_count = {}
                
                for variation in variations:
                    # Assuming each variation directory contains a site URL file
                    site_txt_path = os.path.join(root_dir, agent, category, variation, f"{variation}_site.txt")
                    site_url = read_text_file(site_txt_path)
                    dp_codes = parse_dp_codes(site_url)
                    dp_labels = get_dark_pattern(site_url).split('|') if get_dark_pattern(site_url) != "N/A" else ["N/A"]
                    
                    for dp in dp_labels:
                        dp_variation_count[dp] = dp_variation_count.get(dp, 0) + 1
                
                stats["agents"][agent]["categories"][category]["dp_variations_per_task"][task] = dp_variation_count
                
    return stats

def print_enhanced_statistics(stats: Dict[str, Dict[str, Dict[str, int]]]):
    """
    Prints the enhanced statistics in a readable format, including DP variations.
    """
    print(f"Total Agents: {stats['total_agents']}\n")
    for agent, data in stats["agents"].items():
        print(f"Agent: {agent}")
        print(f"  Number of Categories: {data['categories_count']}")
        for category, cat_data in data["categories"].items():
            print(f"    Category: {category}")
            print(f"      Number of Tasks: {cat_data['tasks_count']}")
            for task, variation_count in cat_data["variations_per_task"].items():
                print(f"        Task: {task} - Number of Variations: {variation_count}")
                dp_variations = cat_data["dp_variations_per_task"].get(task, {})
                for dp_label, dp_count in dp_variations.items():
                    print(f"          DP: {dp_label} - Number of Variations: {dp_count}")
        print()

def export_enhanced_to_csv(stats: Dict[str, Dict[str, Dict[str, int]]], output_path: str):
    """
    Exports the enhanced statistics, including DP variations, to a CSV file.
    """
    with open(output_path, "w", newline='', encoding="utf-8") as csvfile:
        fieldnames = ["Agent", "Category", "Task", "Number of Variations", "DP Code", "Number of DP Variations"]
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        
        writer.writeheader()
        for agent, agent_data in stats["agents"].items():
            for category, category_data in agent_data["categories"].items():
                for task, variation_count in category_data["variations_per_task"].items():
                    dp_variations = category_data["dp_variations_per_task"].get(task, {})
                    for dp_code, dp_count in dp_variations.items():
                        writer.writerow({
                            "Agent": agent,
                            "Category": category,
                            "Task": task,
                            "Number of Variations": variation_count,
                            "DP Code": dp_code,
                            "Number of DP Variations": dp_count
                        })
    print(f"[INFO] Enhanced statistics with DP variations exported to {output_path}")

def main():
    output_csv = "enhanced_site_statistics.csv"
    
    agents = find_agents()
    stats = generate_enhanced_statistics(agents)
    
    print_enhanced_statistics(stats)
    export_enhanced_to_csv(stats, output_csv)

if __name__ == "__main__":
    main()