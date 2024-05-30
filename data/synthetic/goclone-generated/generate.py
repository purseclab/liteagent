import csv
import subprocess

def generate_sites(file_path):
    with open(file_path, 'r') as input_file:
        reader = csv.reader(input_file)
        next(reader)  # Skip the header

        for row in reader:
            site = row[0]
            subprocess.run(['goclone', site])

if __name__ == '__main__':
    file_path = "/home/bond/Desktop/darkpatterncombined/prompt-creator/website-filter/working_synthetic_sites.csv"
    generate_sites(file_path)
