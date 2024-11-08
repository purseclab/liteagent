# conftest.py


def pytest_addoption(parser):
    """Define custom command-line options for pytest."""
    parser.addoption(
        "--data-dir",
        action="store",
        default=None,
        help="Directory containing JSON files to compare.",
    )
