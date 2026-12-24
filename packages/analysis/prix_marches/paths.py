from pathlib import Path

PACKAGE_ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = PACKAGE_ROOT / "data" / "raw"
PROCESSED_FILE = PACKAGE_ROOT / "data" / "processed" / "prices.csv"
WEB_DATA_FILE = PACKAGE_ROOT.parent.parent / "apps" / "web" / "src" / "data" / "prices.json"
