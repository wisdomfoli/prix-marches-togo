from pathlib import Path

PACKAGE_ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = PACKAGE_ROOT / "data" / "raw"
PROCESSED_DIR = PACKAGE_ROOT / "data" / "processed"
RESULTS_DIR = PACKAGE_ROOT / "results"
