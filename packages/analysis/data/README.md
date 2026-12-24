# Données

Les fichiers de données ne sont pas versionnés. Pour récupérer la dernière version par l'[API de la Banque mondiale](https://microdata.worldbank.org/catalog/4483/data-api) :

```bash
pnpm data:fetch
```

Le fichier obtenu ne contient que les colonnes utilisées par le projet. Le fichier complet (102 colonnes) est sur la page [Get Microdata du jeu Togo](https://microdata.worldbank.org/catalog/8676/get-microdata), à placer dans `data/raw/` sans le modifier.

Les fichiers nettoyés sont écrits dans `data/processed/`.

## Source

Bo Pieter Johannes Andrée, *Monthly food price estimates by product and market*, Banque mondiale, Microdata Library, 2021, version 2026-12-14. Réf. TGO_2021_RTFP_v02_M. [doi.org/10.48529/2ZH0-JF55](https://doi.org/10.48529/2ZH0-JF55)

Les prix sont des **estimations** : une partie des valeurs est calculée par un modèle, pas relevée sur le marché.

Source de secours : [WFP Togo Food Prices, sur HDX](https://data.humdata.org/dataset/wfp-food-prices-for-togo).
