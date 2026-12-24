# @prix-marches/analysis

Nettoyage et analyse des prix alimentaires sur les marchés du Togo (pandas, matplotlib).

```bash
pnpm data:fetch        # dernière version des prix, par l'API
pnpm data              # nettoyage puis export pour le site
pnpm notebook          # JupyterLab
pnpm nx test analysis
pnpm nx lint analysis
```

| Dossier | Rôle |
| --- | --- |
| `prix_marches/` | `clean.py` (nettoyage), `analyze.py` (calculs), `export.py` (JSON du site) |
| `notebooks/` | Exploration et analyses |
| `data/raw/` | Fichiers téléchargés, jamais modifiés ([source](data/README.md)) |
| `data/processed/` | Données nettoyées |
