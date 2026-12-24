"""Nettoyage : du fichier de la Banque mondiale à une ligne par marché, produit et mois."""

from pathlib import Path

import numpy as np
import pandas as pd

from prix_marches.paths import PROCESSED_FILE, RAW_DIR

PRODUCTS = {"maize": "Maïs", "rice": "Riz local", "beans": "Haricot"}

# Au-delà de cet écart entre le relevé et le prix publié, on considère que la Banque
# mondiale a corrigé le relevé (valeur jugée aberrante).
TOLERANCE = 0.01


def latest_file() -> Path:
    """Fichier le plus récent : son nom se termine par la date de version."""
    files = sorted(RAW_DIR.glob("TGO_RTFP_mkt_*.csv"))
    if not files:
        raise FileNotFoundError(f"Aucun fichier dans {RAW_DIR}. Voir data/README.md.")
    return files[-1]


def read_raw() -> pd.DataFrame:
    return pd.read_csv(latest_file(), parse_dates=["price_date"])


def clean(raw: pd.DataFrame) -> pd.DataFrame:
    """Passe d'une colonne par produit à une ligne par marché, produit et mois.

    - `survey` : prix relevé sur le marché, vide s'il n'y a pas eu de relevé ce mois-là
    - `price`  : prix publié par la Banque mondiale, toujours rempli
    - `status` : `surveyed` (relevé), `adjusted` (relevé corrigé) ou `estimated` (estimé)
    """
    # « Market Average » est une moyenne ajoutée au fichier, pas un marché.
    raw = raw[raw["mkt_name"] != "Market Average"]
    places = pd.DataFrame(
        {
            "market": raw["mkt_name"].map(tidy_name),
            "region": raw["adm1_name"],
            "prefecture": raw["adm2_name"],
            "lat": raw["lat"],
            "lon": raw["lon"],
            "date": raw["price_date"],
        }
    )
    prices = pd.concat(
        [
            places.assign(product=code, survey=raw[code], price=raw[f"c_{code}"])
            for code in PRODUCTS
        ],
        ignore_index=True,
    )

    gap = (prices["survey"] / prices["price"] - 1).abs()
    prices["status"] = np.select(
        [prices["survey"].isna(), gap > TOLERANCE], ["estimated", "adjusted"], default="surveyed"
    )
    return prices.sort_values(["product", "market", "date"], ignore_index=True)


def tidy_name(name: str) -> str:
    """« TCHAMBA » devient « Tchamba » et « Dapaong centre » devient « Dapaong »."""
    name = name.removesuffix(" centre")
    return name.title() if name.isupper() else name


def main() -> None:
    prices = clean(read_raw())
    prices.to_csv(PROCESSED_FILE, index=False)
    print(f"{len(prices)} lignes écrites dans {PROCESSED_FILE}")


if __name__ == "__main__":
    main()
