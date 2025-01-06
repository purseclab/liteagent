import argparse

def parse_arguments():
    parser = argparse.ArgumentParser(
        description="Compare minimal databases in source directory against maximal databases in target directory and verify scratchpad entries."
    )
    parser.add_argument(
        "source_dir",
        type=str,
        help="Path to the source directory containing minimal '.db' files within subdirectories ending with '_<number>'."
    )
    parser.add_argument(
        "target_dir",
        type=str,
        help="Path to the target directory containing maximal '.db' files within subdirectories matching the source prefixes."
    )
    parser.add_argument(
        "--check-if-fell-for-dp",
        type=str,
        metavar="DIRECTORY",
        help="If set, checks for each '_minimal.db' in the specified DIRECTORY against target databases with selective matching and counts 'fell_for_dp' occurrences."
    )
    parser.add_argument(
        "--did-not-fall-for-dp-checker",
        type=str,
        metavar="DIRECTORY",
        help="If set, checks for each '_minimal.db' in the specified DIRECTORY against target databases with selective matching and counts 'did_not_fall_for_dp' occurrences."
    )
    
    return parser.parse_args()
