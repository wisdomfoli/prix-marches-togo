"""Export : le fichier JSON lu par le tableau de bord."""

import json

import pandas as pd

from prix_marches.analyze import monthly_average, ranking, tracked_markets, yearly_change
from prix_marches.clean import PRODUCTS, latest_file
from prix_marches.paths import PROCESSED_FILE, WEB_DATA_FILE

STATUS_CODES = {"surveyed": "r", "adjusted": "c", "estimated": "e"}


def build(prices: pd.DataFrame, version: str) -> dict:
    """Prépare les données du site, avec des prix arrondis au franc."""
    tracked = tracked_markets(prices)
    average = monthly_average(tracked)
    change = yearly_change(average)
    ranked = ranking(tracked)

    products = []
    for code, label in PRODUCTS.items():
        rows = tracked[tracked["product"] == code]
        yearly = ranked[ranked["product"] == code].set_index("market")["price"]
        markets = [
            {
                "name": name,
                "region": group["region"].iloc[0],
                "prefecture": group["prefecture"].iloc[0],
                "lat": float(group["lat"].iloc[0]),
                "lon": float(group["lon"].iloc[0]),
                "prices": to_francs(group["price"]),
                # Un caractère par mois : r (relevé), c (corrigé), e (estimé).
                "status": "".join(group["status"].map(STATUS_CODES)),
                "yearPrice": round(yearly[name]) if name in yearly.index else None,
            }
            for name, group in rows.groupby("market")
        ]
        products.append(
            {
                "id": code,
                "label": label,
                "average": to_francs(average[code]),
                "yearlyChange": round(float(change[code]), 4),
                "markets": markets,
            }
        )
    months = average.index.strftime("%Y-%m").tolist()
    return {"version": version, "months": months, "products": products}


def to_francs(values: pd.Series) -> list[int]:
    return values.round().astype(int).tolist()


def main() -> None:
    version = latest_file().stem.split("_")[-1]
    data = build(pd.read_csv(PROCESSED_FILE, parse_dates=["date"]), version)
    WEB_DATA_FILE.parent.mkdir(exist_ok=True)
    WEB_DATA_FILE.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"{WEB_DATA_FILE.stat().st_size // 1000} Ko écrits dans {WEB_DATA_FILE}")


if __name__ == "__main__":
    main()
