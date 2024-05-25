import csv
import subprocess

with open('websites.csv', 'r') as input_file:
    reader = csv.reader(input_file)

    for row in reader:
        site = row[0]
        subprocess.run(['goclone', site])