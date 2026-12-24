"""Analyses : marchés suivis, moyenne mensuelle, évolution sur un an, classement."""

import pandas as pd

# Le riz et le haricot ne sont relevés que depuis janvier 2015.
START = "2015-01-01"
# Les marchés du fichier ont soit moins de 10 relevés, soit plus de 100.
MIN_SURVEYS = 100
# Pour classer un marché, il faut des relevés récents : au moins 6 sur les 12 derniers mois.
MIN_RECENT_SURVEYS = 6


def tracked_markets(prices: pd.DataFrame) -> pd.DataFrame:
    """Garde les marchés relevés régulièrement, de 2015 au dernier mois relevé."""
    surveys = prices.groupby(["product", "market"])["survey"].transform("count")
    last_survey = prices.loc[prices["survey"].notna(), "date"].max()
    in_period = prices["date"].between(START, last_survey)
    return prices[(surveys >= MIN_SURVEYS) & in_period]


def monthly_average(tracked: pd.DataFrame) -> pd.DataFrame:
    """Moyenne simple des marchés suivis : une ligne par mois, une colonne par produit."""
    return tracked.pivot_table(index="date", columns="product", values="price", aggfunc="mean")


def yearly_change(average: pd.DataFrame) -> pd.Series:
    """Évolution du dernier mois par rapport au même mois un an plus tôt."""
    return average.iloc[-1] / average.iloc[-13] - 1


def ranking(tracked: pd.DataFrame) -> pd.DataFrame:
    """Prix moyen de chaque marché sur 12 mois, du moins cher au plus cher."""
    since = tracked["date"].max() - pd.DateOffset(months=11)
    recent = tracked[tracked["date"] >= since]
    result = (
        recent.groupby(["product", "market", "region", "prefecture"])
        .agg(price=("price", "mean"), surveys=("survey", "count"))
        .reset_index()
    )
    result = result[result["surveys"] >= MIN_RECENT_SURVEYS]
    return result.sort_values(["product", "price"], ignore_index=True)
