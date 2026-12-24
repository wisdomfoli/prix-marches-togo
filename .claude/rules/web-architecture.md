---
paths:
  - "apps/web/**/*.{ts,tsx,css}"
---

# apps/web (React)

Tableau de bord statique : React, Vite, TypeScript, Tailwind CSS 4. Jamais Next.js.

- Les données viennent de `src/data/prices.json`, exporté par `pnpm data`. Pas d'API ni de base de données.
- Textes en français, contrôles avec un nom accessible.
- Pas de `dangerouslySetInnerHTML`. Toute variable `VITE_*` est publique.
- Tests Vitest à côté du fichier testé (`*.test.tsx`).
