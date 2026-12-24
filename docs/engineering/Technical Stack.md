# Stack technique

Versions vérifiées le 24/12/2026. Les versions JS installées sont figées dans `pnpm-lock.yaml`.

| Outil | Version | Rôle |
| --- | --- | --- |
| pnpm | 12.30 | Paquets JS et espace de travail |
| Nx | 24.1 | Lance les tâches de tous les paquets, avec cache |
| TypeScript | 6.0 | Nx 24 n'accepte pas encore TypeScript 7 |
| Biome | 2.6 | Lint et format du TypeScript |
| Vitest | 5.1 | Tests du web |
| React | 19.3 | Interface |
| Vite | 8.4 | Serveur de développement et build |
| Tailwind CSS | 4.3 | Styles |
| Recharts | 3.11 | Graphique |
| Python | 3.13 ou plus | Analyse |
| pandas | 3.1 | Données |
| matplotlib | 3.11 | Graphiques |
| JupyterLab | 4.7 | Notebooks |
| Ruff | 0.17 | Lint et format du Python |
| pytest | 9.2 | Tests de l'analyse |

## Choix

- Même organisation que mes autres projets : monorepo Nx + pnpm, `apps/` et `packages/`.
- Pas d'API, de base de données ni de Docker : le tableau de bord lit un fichier JSON versionné, donc il fonctionne sans télécharger les données.
- Site publié sur GitHub Pages à chaque fusion dans `main` (`.github/workflows/deploy.yml`).
- Contour du Togo : Natural Earth, domaine public, simplifié dans `apps/web/src/lib/togo.ts`.
- Recharts se charge à part, après le texte, pour les connexions lentes.
