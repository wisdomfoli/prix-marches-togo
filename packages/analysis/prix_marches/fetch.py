"""Récupération : les prix du Togo depuis l'API de la Banque mondiale."""

import json
import re
from urllib.parse import urlencode
from urllib.request import urlopen

import pandas as pd

from prix_marches.clean import PRODUCTS
from prix_marches.paths import RAW_DIR

API = "https://microdata.worldbank.org/api/tables"
TABLE = "fcv/wld_2021_rtfp_v02_m"
PAGE_SIZE = 10_000  # maximum accepté par l'API
FIELDS = ["adm1_name", "adm2_name", "mkt_name", "lat", "lon", "price_date"]


def call(action: str, **params) -> dict:
    """Interroge l'API. Elle est lente : jusqu'à une minute par page."""
    with urlopen(f"{API}/{action}/{TABLE}?{urlencode(params)}", timeout=180) as response:
        return json.load(response)


def latest_version() -> str:
    """Date de version des données, lue dans la description de la table."""
    description = call("info")["result"]["metadata"]["description"]
    match = re.search(r"version date: (\d{4}-\d{2}-\d{2})", description)
    if not match:
        raise ValueError(f"Date de version introuvable dans : {description}")
    return match[1]


def download() -> pd.DataFrame:
    """Télécharge toutes les lignes du Togo, page par page."""
    fields = [*FIELDS, *PRODUCTS, *(f"c_{code}" for code in PRODUCTS)]
    rows, found = [], 1
    while len(rows) < found:
        page = call("data", ISO3="TGO", fields=",".join(fields), limit=PAGE_SIZE, offset=len(rows))
        found = page["found"]
        if not page["data"]:
            raise ValueError(f"L'API s'est arrêtée à {len(rows)} lignes sur {found}.")
        rows += page["data"]

    prices = pd.DataFrame(rows, columns=fields)
    if prices.duplicated(["mkt_name", "price_date"]).any():
        raise ValueError("L'API a renvoyé deux fois la même ligne.")
    return prices


def main() -> None:
    file = RAW_DIR / f"TGO_RTFP_mkt_2007_{latest_version()}.csv"
    if file.exists():
        print(f"Déjà à jour : {file.name}")
        return
    prices = download()
    prices.to_csv(file, index=False)
    print(f"{len(prices)} lignes écrites dans {file}")


if __name__ == "__main__":
    main()
