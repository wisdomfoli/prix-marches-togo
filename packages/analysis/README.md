# @prix-marches/analysis

Nettoyage et analyse des prix alimentaires sur les marchés du Togo (pandas, matplotlib).

```bash
pnpm notebook          # JupyterLab
pnpm nx test analysis
pnpm nx lint analysis
```

| Dossier | Rôle |
| --- | --- |
| `prix_marches/` | Code réutilisable |
| `notebooks/` | Exploration et analyses |
| `data/raw/` | Fichiers téléchargés, jamais modifiés ([source](data/README.md)) |
| `data/processed/` | Données nettoyées |
| `results/` | Graphiques et exports, non versionnés |
