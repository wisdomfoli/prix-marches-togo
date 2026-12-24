import pandas as pd
import pytest

from prix_marches.clean import PRODUCTS, clean


@pytest.fixture
def raw() -> pd.DataFrame:
    """Petit fichier au format de la Banque mondiale, avec des prix faciles à vérifier.

    - ALPHA : 100 F, relevé tous les mois
    - Beta : 200 F, relevé tous les mois sauf les 12 derniers
    - Gamma : 900 F, jamais relevé
    Tous les prix doublent sur les 12 derniers mois.
    """
    dates = pd.date_range("2014-01-01", periods=144, freq="MS")
    rows = []
    for name, base in [("ALPHA", 100), ("Beta", 200), ("Gamma", 900), ("Market Average", 400)]:
        for i, date in enumerate(dates):
            recent = i >= 132
            price = base * (2 if recent else 1)
            surveyed = name == "ALPHA" or (name == "Beta" and not recent)
            row = {"mkt_name": name, "adm1_name": "R", "adm2_name": "P", "price_date": date}
            row |= {"lat": 8.5, "lon": 1.0}
            for code in PRODUCTS:
                row[code] = price if surveyed else None
                row[f"c_{code}"] = price
            rows.append(row)
    return pd.DataFrame(rows)


@pytest.fixture
def prices(raw: pd.DataFrame) -> pd.DataFrame:
    return clean(raw)
