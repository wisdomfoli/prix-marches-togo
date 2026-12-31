import { expect, test } from "vitest";
import {
  chartRows,
  formatMonth,
  formatPrice,
  type Market,
  months,
  ofMonth,
  type Product,
  priceLevels,
  priceTicks,
  products,
  rankMarkets,
} from "./prices";

const market = (over: Partial<Market>): Market => ({
  name: "A",
  region: "R",
  prefecture: "P",
  lat: 8,
  lon: 1,
  prices: [100, 110, 120, 130],
  status: "rrrr",
  yearPrice: 115,
  ...over,
});

test("les données exportées ont un prix et un statut par mois", () => {
  for (const product of products) {
    expect(product.average).toHaveLength(months.length);
    for (const { prices, status } of product.markets) {
      expect(prices).toHaveLength(months.length);
      expect(status).toMatch(new RegExp(`^[rce]{${months.length}}$`));
    }
  }
});

test("formatMonth écrit le mois en français", () => {
  expect(formatMonth("2026-10")).toBe("octobre 2026");
});

test("formatPrice sépare les milliers et ajoute F", () => {
  expect(formatPrice(158)).toBe("158\u00a0F");
  expect(formatPrice(1234)).toBe("1\u202f234\u00a0F");
});

test("priceTicks donne des graduations rondes au-dessus du prix le plus haut", () => {
  expect(priceTicks([{ month: "2026-10", average: 158, solid0: 415, dashed0: null }])).toEqual([
    0, 100, 200, 300, 400, 500,
  ]);
});

test("rankMarkets trie par prix et écarte les marchés sans prix récent", () => {
  const ranked = rankMarkets([
    market({ name: "cher", yearPrice: 300 }),
    market({ name: "ancien", yearPrice: null }),
    market({ name: "bas", yearPrice: 100 }),
  ]);
  expect(ranked.map((item) => item.name)).toEqual(["bas", "cher"]);
});

test("chartRows sépare les prix relevés des prix estimés et relie les deux courbes", () => {
  const product: Product = {
    id: "p",
    label: "P",
    average: [1, 2, 3, 4],
    yearlyChange: 0,
    markets: [],
  };
  const rows = chartRows(product, [market({ status: "rrer" })], 0).slice(0, 4);
  expect(rows.map((row) => row.solid0)).toEqual([100, 110, null, 130]);
  expect(rows.map((row) => row.dashed0)).toEqual([null, 110, 120, 130]);
});

test("priceLevels fait trois groupes égaux", () => {
  const names = ["a", "b", "c", "d", "e", "f"];
  const levels = priceLevels(names.map((name) => market({ name })));
  expect(names.map((name) => levels.get(name))).toEqual([
    "low",
    "low",
    "mid",
    "mid",
    "high",
    "high",
  ]);
});

test("ofMonth fait l'élision devant une voyelle", () => {
  expect(ofMonth("2026-10")).toBe("d'octobre 2026");
  expect(ofMonth("2026-11")).toBe("de novembre 2026");
});
