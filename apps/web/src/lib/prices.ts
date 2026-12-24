import data from "../data/prices.json";

export type Market = {
  name: string;
  region: string;
  prefecture: string;
  lat: number;
  lon: number;
  /** Un prix par mois, en francs CFA le kilo. */
  prices: number[];
  /** Un caractère par mois : r (relevé), c (relevé corrigé), e (estimé). */
  status: string;
  /** Prix moyen sur 12 mois, ou null si le marché n'est plus assez relevé. */
  yearPrice: number | null;
};

export type Product = {
  id: string;
  label: string;
  average: number[];
  yearlyChange: number;
  markets: Market[];
};

/** Date de la version publiée par la Banque mondiale. */
export const version: string = data.version;
export const months: string[] = data.months;
export const products: Product[] = data.products;

const monthFormat = new Intl.DateTimeFormat("fr-FR", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** « 2026-10 » devient « octobre 2026 ». */
export function formatMonth(month: string): string {
  return monthFormat.format(new Date(`${month}-01T00:00:00Z`));
}

/** « d'octobre 2026 », « de novembre 2026 ». */
export function ofMonth(month: string): string {
  const text = formatMonth(month);
  return /^[ao]/.test(text) ? `d'${text}` : `de ${text}`;
}

export function formatPrice(price: number): string {
  return `${price.toLocaleString("fr-FR")}\u00a0F`;
}

/** Graduations rondes pour l'axe des prix, de 0 au prix le plus haut. */
export function priceTicks(rows: ChartRow[]): number[] {
  const highest = Math.max(
    ...rows.flatMap((row) => Object.values(row).map(Number)).filter(Number.isFinite),
  );
  const step = [50, 100, 200, 500].find((size) => highest / size <= 5) ?? 1000;
  return Array.from({ length: Math.ceil(highest / step) + 1 }, (_, i) => i * step);
}

/** Marchés classés du moins cher au plus cher, sans ceux qui ne sont plus assez relevés. */
export function rankMarkets(markets: Market[]): (Market & { yearPrice: number })[] {
  return markets
    .filter((market) => market.yearPrice !== null)
    .map((market) => ({ ...market, yearPrice: market.yearPrice ?? 0 }))
    .sort((a, b) => a.yearPrice - b.yearPrice);
}

export type Level = "low" | "mid" | "high";

/** Partage les marchés classés en trois groupes égaux : peu chers, moyens, chers. */
export function priceLevels(ranked: Market[]): Map<string, Level> {
  return new Map(
    ranked.map((market, i) => {
      const third = Math.floor((i / ranked.length) * 3);
      return [market.name, (["low", "mid", "high"] as const)[third] ?? "high"];
    }),
  );
}

export type ChartRow = { month: string; average: number } & Record<string, number | string | null>;

/**
 * Une ligne par mois pour le graphique. Chaque marché a deux courbes : `solid` pour les
 * prix relevés, `dashed` pour les prix estimés. Les mois voisins d'une estimation sont dans
 * les deux, pour que les courbes se rejoignent.
 */
export function chartRows(product: Product, selected: (Market | undefined)[], from: number) {
  return months.slice(from).map((month, offset) => {
    const i = from + offset;
    const row: ChartRow = { month, average: product.average[i] ?? 0 };
    selected.forEach((market, slot) => {
      if (!market) return;
      const price = market.prices[i] ?? null;
      const estimated = market.status[i] === "e";
      const nearEstimate = market.status[i - 1] === "e" || market.status[i + 1] === "e";
      row[`solid${slot}`] = estimated ? null : price;
      row[`dashed${slot}`] = estimated || nearEstimate ? price : null;
    });
    return row;
  });
}
