---
paths:
  - "packages/analysis/**"
---

# packages/analysis (Python)

Nettoyage et analyse des prix alimentaires sur les marchés du Togo.

- Wisdom apprend pandas avec ce paquet. Explique chaque étape ; n'écris la solution que s'il la demande.
- `data/raw/` n'est jamais modifié. Le fichier nettoyé va dans `data/processed/`, non versionné. Les graphiques du README vont dans `docs/images/`.
- Les chemins viennent de `prix_marches/paths.py`.
- Un notebook sert à explorer. Le code réutilisé passe dans `prix_marches/`, avec un test.
- `fetch.py` télécharge, `clean.py` prépare les prix, `analyze.py` calcule, `export.py` écrit `apps/web/src/data/prices.json`. Ne pas modifier ce JSON à la main : `pnpm data`.
- Un prix est relevé, corrigé ou estimé (colonne `status`) : le rappeler dans les résultats.
