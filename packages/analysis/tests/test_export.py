import json

from prix_marches.export import build


def test_export_has_one_price_and_one_status_per_month(prices):
    data = json.loads(json.dumps(build(prices, "2026-12-14")))
    months = len(data["months"])
    assert data["months"][0] == "2015-01"
    assert [product["id"] for product in data["products"]] == ["maize", "rice", "beans"]
    for product in data["products"]:
        assert len(product["average"]) == months
        for market in product["markets"]:
            assert len(market["prices"]) == len(market["status"]) == months


def test_market_without_recent_surveys_has_no_year_price(prices):
    markets = {
        market["name"]: market for market in build(prices, "2026-12-14")["products"][0]["markets"]
    }
    assert markets["Alpha"]["yearPrice"] == 200
    assert markets["Beta"]["yearPrice"] is None
    assert markets["Beta"]["status"].endswith("e" * 12)
