# Prix des marchés du Togo

Analyse des prix alimentaires sur les marchés du Togo à partir de données publiques, puis tableau de bord web.
Projet d'apprentissage de Wisdom (IA/ML et data). Répondre en français.

Monorepo Nx + pnpm : analyse en Python (pandas), tableau de bord React (Vite).

## Commandes

```bash
pnpm install      # dépendances JS
pnpm py:setup     # .venv Python à la racine

pnpm data:fetch   # télécharge la dernière version des prix (API Banque mondiale)
pnpm data         # nettoie les données et exporte le JSON du site
pnpm notebook     # JupyterLab
pnpm dev:web      # tableau de bord sur 3000

pnpm lint         # Biome (TS) + Ruff (Python)
pnpm typecheck
pnpm test         # Vitest + pytest
pnpm build
```

Toujours `pnpm`, jamais `npm` ni `yarn`. Cible unitaire : `pnpm nx <cible> <projet>`.
Python : un seul `.venv` à la racine ; une dépendance s'ajoute dans `packages/analysis/pyproject.toml`, puis `pnpm py:setup`.

## Carte du dépôt

| Chemin | Rôle | Règle détaillée |
| --- | --- | --- |
| `apps/web` | Tableau de bord React | [web-architecture](.claude/rules/web-architecture.md) |
| `packages/analysis` | Nettoyage et analyse (Python) | [analysis](.claude/rules/analysis.md) |
| `packages/config` | Bases tsconfig | |
| `docs/` | Présentation, stack, suivi | |

## Conventions transverses

- TypeScript strict, lint et format **Biome**. Python, lint et format **Ruff**.
- Vérifier la version actuelle d'un paquet avant de l'ajouter.
- Jamais de secret en dur ni committé.
- Notes du projet dans Obsidian : `~/Documents/Notes/prix-marches-togo/`.

## Git

- Branche de travail : `develop`. Les PR ciblent `main`.
- Commits en Conventional Commits, scope = app ou paquet : `feat(analysis): …`, `feat(web): …`.
- Ne commit et ne push que si on te le demande.

## Avant de considérer une tâche terminée

1. `pnpm lint` et `pnpm typecheck` sur le périmètre touché.
2. `pnpm test`.
3. Signale explicitement ce qui n'a pas pu être vérifié.
