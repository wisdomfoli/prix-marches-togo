---
paths:
  - "packages/analysis/**"
---

# packages/analysis (Python)

Nettoyage et analyse des prix alimentaires sur les marchés du Togo.

- Wisdom apprend pandas avec ce paquet : il écrit le code d'analyse. Explique, donne des pistes, relis. N'écris la solution que s'il la demande.
- `data/raw/` n'est jamais modifié. Les fichiers nettoyés vont dans `data/processed/`, les graphiques et exports dans `results/`. Aucun de ces dossiers n'est versionné.
- Les chemins viennent de `prix_marches/paths.py`.
- Un notebook sert à explorer. Le code réutilisé passe dans `prix_marches/`, avec un test.
- Une partie des prix est estimée par un modèle : le rappeler dans les résultats.
