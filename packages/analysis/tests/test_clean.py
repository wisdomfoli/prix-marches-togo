from prix_marches.clean import PRODUCTS, clean, tidy_name


def test_one_row_per_market_product_and_month(prices):
    assert len(prices) == 3 * 144 * len(PRODUCTS)
    assert not prices.duplicated(["market", "product", "date"]).any()


def test_market_average_is_removed(prices):
    assert set(prices["market"]) == {"Alpha", "Beta", "Gamma"}


def test_status_tells_surveyed_from_estimated(prices):
    status = prices.groupby("market")["status"].unique().map(set)
    assert status["Alpha"] == {"surveyed"}
    assert status["Beta"] == {"surveyed", "estimated"}
    assert status["Gamma"] == {"estimated"}


def test_corrected_survey_is_flagged_and_published_price_is_kept(raw):
    raw.loc[0, "maize"] = 300
    first = clean(raw).query("product == 'maize' and market == 'Alpha'").iloc[0]
    assert first["status"] == "adjusted"
    assert first["survey"] == 300
    assert first["price"] == 100


def test_tidy_name():
    assert tidy_name("TCHAMBA") == "Tchamba"
    assert tidy_name("Dapaong centre") == "Dapaong"
    assert tidy_name("Agoè Assiyéyé") == "Agoè Assiyéyé"
