import { useState } from "react";
import { formatPrice, type Level, type Market, type rankMarkets } from "../lib/prices";
import { Pills } from "./pills";

const SHORT = 5;
const VIEWS = [
  { label: "Moins chers", value: "low" },
  { label: "Plus chers", value: "high" },
  { label: "Tous", value: "all" },
];

type Props = {
  ranked: ReturnType<typeof rankMarkets>;
  levels: Map<string, Level>;
  selected: (Market | undefined)[];
  onToggle: (name: string) => void;
};

export function MarketList({ ranked, levels, selected, onToggle }: Props) {
  const [view, setView] = useState("low");
  const mean = ranked.reduce((sum, market) => sum + market.yearPrice, 0) / ranked.length;
  const shown =
    view === "low"
      ? ranked.slice(0, SHORT)
      : view === "high"
        ? ranked.slice(-SHORT).reverse()
        : ranked;
  const names = selected.map((market) => market?.name);

  return (
    <>
      <Pills label="Marchés affichés" options={VIEWS} value={view} onChange={setView} />
      <ul className="mt-4 max-h-108 overflow-y-auto">
        {shown.map((market) => {
          const gap = Math.round(market.yearPrice - mean);
          return (
            <li key={market.name} className="border-b border-line last:border-0">
              <button
                type="button"
                aria-pressed={names.includes(market.name)}
                className="flex w-full cursor-pointer items-center gap-4 rounded-2xl px-3 py-3 text-left hover:bg-field aria-pressed:bg-field"
                onClick={() => onToggle(market.name)}
              >
                <span
                  className="size-3.5 shrink-0 rounded-full"
                  style={{ background: `var(--color-${levels.get(market.name)})` }}
                />
                <span className="grow">
                  <span className="block font-semibold">{market.name}</span>
                  <span className="text-sm text-muted">{market.region}</span>
                </span>
                <span className="text-right">
                  <span className="block text-lg font-bold">{formatPrice(market.yearPrice)}</span>
                  <span className="text-sm text-muted">
                    {gap < 0 ? "−" : "+"}
                    {formatPrice(Math.abs(gap))}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
