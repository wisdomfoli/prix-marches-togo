import pandas as pd

from prix_marches.analyze import monthly_average, ranking, tracked_markets, yearly_change


def test_tracked_markets_drops_unsurveyed_markets_and_months_before_2015(prices):
    tracked = tracked_markets(prices)
    assert set(tracked["market"]) == {"Alpha", "Beta"}
    assert tracked["date"].min() == pd.Timestamp("2015-01-01")


def test_tracked_markets_stops_at_last_survey(prices):
    late = prices["date"] > "2025-10-01"
    prices.loc[late, "survey"] = None
    assert tracked_markets(prices)["date"].max() == pd.Timestamp("2025-10-01")


def test_average_and_yearly_change(prices):
    average = monthly_average(tracked_markets(prices))
    assert average["maize"].iloc[0] == 150
    assert average["maize"].iloc[-1] == 300
    assert yearly_change(average)["maize"] == 1


def test_ranking_needs_recent_surveys(prices):
    result = ranking(tracked_markets(prices)).query("product == 'maize'")
    assert result["market"].tolist() == ["Alpha"]
    assert result["price"].tolist() == [200]
