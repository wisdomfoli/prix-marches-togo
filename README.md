# Prix des marchés du Togo

[![CI](https://github.com/wisdomfoli/prix-marches-togo/actions/workflows/ci.yml/badge.svg)](https://github.com/wisdomfoli/prix-marches-togo/actions/workflows/ci.yml)

Le maïs coûte-t-il plus cher à Lomé, à Kara ou à Sokodé ? Comment les prix évoluent-ils d'une année à l'autre ? Ce projet part de données publiques sur les marchés du Togo pour y répondre, avec une analyse en Python puis un tableau de bord en React.

> Projet en cours, première semaine de mon apprentissage de l'IA/ML en public.

## Démarrer

Il faut Node 22 ou plus, pnpm et Python 3.13 ou plus.

```bash
pnpm install      # JavaScript
pnpm py:setup     # Python
pnpm notebook     # analyses (JupyterLab)
pnpm dev:web      # tableau de bord
```

## Données

[Real Time Food Prices, Togo](https://microdata.worldbank.org/catalog/8676), Banque mondiale : estimations mensuelles des prix par produit et par marché, sur 120 marchés, depuis 2007. Téléchargement et citation : [packages/analysis/data](packages/analysis/data/README.md).

## Structure

| Dossier | Rôle |
| --- | --- |
| `apps/web` | Tableau de bord React |
| `packages/analysis` | Nettoyage et analyse des données (pandas) |
| `packages/config` | Configuration TypeScript partagée |
| `docs` | Présentation, stack et suivi |

## Avancement

- [x] Structure du projet
- [ ] Exploration des données
- [ ] Nettoyage
- [ ] Analyse des prix du maïs et du riz
- [ ] Tableau de bord
