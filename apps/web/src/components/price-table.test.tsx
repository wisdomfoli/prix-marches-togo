// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import type { ChartRow, Market } from "../lib/prices";
import { PriceTable } from "./price-table";

const market: Market = {
  name: "Kpalimé",
  region: "Plateaux",
  prefecture: "Kloto",
  lat: 6.9,
  lon: 0.63,
  prices: [200, 210],
  status: "re",
  yearPrice: 205,
};

// Août est relevé, mais aussi dans `dashed` : il touche un mois estimé.
const rows: ChartRow[] = [
  { month: "2026-08", average: 180, solid1: 200, dashed1: 200 },
  { month: "2026-09", average: 190, solid1: null, dashed1: 210 },
];

test("le tableau va du mois le plus récent au plus ancien et signale les prix estimés", () => {
  // La première place est vide : elle ne doit pas créer de colonne.
  render(<PriceTable rows={rows} selected={[undefined, market, undefined]} />);
  const lines = screen
    .getAllByRole<HTMLTableRowElement>("row", { hidden: true })
    .map((row) => [...row.cells].map((cell) => cell.textContent));
  expect(lines).toEqual([
    ["Mois", "Kpalimé", "Moyenne"],
    ["septembre 2026", "210 (estimé)", "190"],
    ["août 2026", "200", "180"],
  ]);
});
