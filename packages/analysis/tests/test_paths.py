from prix_marches.paths import PROCESSED_DIR, RAW_DIR, RESULTS_DIR


def test_data_folders_exist():
    assert RAW_DIR.is_dir()
    assert PROCESSED_DIR.is_dir()
    assert RESULTS_DIR.is_dir()
