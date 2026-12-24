# Prix des marchés du Togo

[![CI](https://github.com/wisdomfoli/prix-marches-togo/actions/workflows/ci.yml/badge.svg)](https://github.com/wisdomfoli/prix-marches-togo/actions/workflows/ci.yml)

Où le maïs, le riz local et le haricot sont-ils les moins chers au Togo ? Comment leurs prix évoluent-ils ? Ce projet part de données publiques pour y répondre, avec une analyse en Python et un tableau de bord en React.

> Première semaine de mon apprentissage de l'IA/ML en public.

![Le tableau de bord : prix par produit, carte des marchés et classement](docs/images/site.png)

## Résultats

![Prix moyen du maïs, du riz local et du haricot depuis 2015](docs/images/evolution.png)

- **Octobre 2026, sur un an :** maïs -43 %, haricot -47 %, riz local -12 %. L'année 2025 était très chère.
- **D'un marché à l'autre :** sur 12 mois, le maïs va de 131 F le kilo à Agbonou à 234 F à Zogbegan. Les moyennes par région sont proches.
- **Fiabilité :** dans le fichier d'origine, près de 80 % des prix de ces trois produits sont estimés par un modèle. En gardant les marchés suivis depuis 2015, il en reste moins de 7 %.
- **Contrôle :** l'écart avec la moyenne des mois d'octobre 2021 à 2025 (maïs -34 %, haricot -32 %, riz local -4 %) est proche de celui du [ministère de l'Agriculture](https://fr.allafrica.com/stories/202612010455.html) (-35 %, -35 %, -5 %).

Le détail est dans les notebooks : [exploration](packages/analysis/notebooks/01_exploration.ipynb), puis [analyse](packages/analysis/notebooks/02_analyse.ipynb).

## Limites

- La moyenne donne le même poids à chaque marché, grand ou petit.
- Entre 6 et 9 % des prix gardés sont des relevés corrigés par la Banque mondiale.
- Les marchés « Lomé » et « Kara » ne sont plus relevés depuis juin 2022.
- Un prix affiché ne garantit pas le prix du jour sur place.

## Démarrer

Il faut Node 22 ou plus, pnpm et Python 3.13 ou plus.

```bash
pnpm install      # JavaScript
pnpm py:setup     # Python
pnpm dev:web      # tableau de bord, prêt à l'emploi
```

Pour refaire l'analyse :

```bash
pnpm data:fetch   # télécharge les prix du Togo
pnpm data         # nettoie les données et met à jour le tableau de bord
pnpm notebook     # analyses (JupyterLab)
```

## Données

[Real Time Food Prices, Togo](https://microdata.worldbank.org/catalog/8676), Banque mondiale : estimations mensuelles des prix par produit et par marché, sur 120 marchés, depuis 2007. Citation : [packages/analysis/data](packages/analysis/data/README.md).

Chaque lundi, une action GitHub cherche une nouvelle version. Si les prix ont changé, elle ouvre une PR ; la fusionner met le site à jour.

## Structure

| Dossier | Rôle |
| --- | --- |
| `apps/web` | Tableau de bord React |
| `packages/analysis` | Nettoyage et analyse des données (pandas) |
| `packages/config` | Configuration TypeScript partagée |
| `docs` | Présentation, stack et suivi |
