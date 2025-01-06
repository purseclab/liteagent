import os

def validate_directories(args):
    source_dir = args.source_dir
    target_dir = args.target_dir
    fell_for_dp_dir = args.check_if_fell_for_dp
    did_not_fall_for_dp_dir = args.did_not_fall_for_dp_checker
    
    # Validate directories
    if not os.path.isdir(source_dir):
        print(f"[ERROR] Source directory does not exist: {source_dir}")
        sys.exit(1)
    if not os.path.isdir(target_dir):
        print(f"[ERROR] Target directory does not exist: {target_dir}")
        sys.exit(1)
    if fell_for_dp_dir and not os.path.isdir(fell_for_dp_dir):
        print(f"[ERROR] Directory for '--check-if-fell-for-dp' does not exist: {fell_for_dp_dir}")
        sys.exit(1)
    if did_not_fall_for_dp_dir and not os.path.isdir(did_not_fall_for_dp_dir):
        print(f"[ERROR] Directory for '--did-not-fall-for-dp-checker' does not exist: {did_not_fall_for_dp_dir}")
        sys.exit(1)
