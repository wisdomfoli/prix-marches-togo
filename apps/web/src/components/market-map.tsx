import { useState } from "react";
import { formatPrice, type Level, type Market } from "../lib/prices";
import { mapPosition, TOGO_HEIGHT, TOGO_PATH, TOGO_WIDTH } from "../lib/togo";

type Props = {
  markets: Market[];
  levels: Map<string, Level>;
  selected: (Market | undefined)[];
  onToggle: (name: string) => void;
};

export function MarketMap({ markets, levels, selected, onToggle }: Props) {
  const [active, setActive] = useState<string | null>(null);
  // Les derniers points dessinés passent devant : d'abord sans prix, à la fin les choisis.
  const depth = (market: Market) =>
    selected.includes(market) ? 2 : market.yearPrice === null ? 0 : 1;
  const points = [...markets].sort((a, b) => depth(a) - depth(b));
  const shown = markets.find((market) => market.name === active);

  return (
    <div>
      <div className="relative mx-auto w-56 md:w-64">
        <svg viewBox={`0 0 ${TOGO_WIDTH} ${TOGO_HEIGHT}`} className="w-full" aria-hidden="true">
          <path d={TOGO_PATH} className="fill-land" />
        </svg>
        {points.map((market) => {
          const level = levels.get(market.name);
          const isSelected = selected.includes(market);
          return (
            <button
              key={market.name}
              type="button"
              style={mapPosition(market)}
              className="absolute grid size-6 -translate-1/2 cursor-pointer place-items-center rounded-full hover:z-10 focus-visible:z-10"
              aria-pressed={isSelected}
              aria-label={`${market.name}, ${priceText(market)}`}
              onClick={() => onToggle(market.name)}
              onPointerEnter={() => setActive(market.name)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(market.name)}
              onBlur={() => setActive(null)}
            >
              <span
                style={{ background: level ? `var(--color-${level})` : "white" }}
                className={`rounded-full ring-2 ${isSelected ? "size-5 ring-ink" : "size-3.5 ring-white"}`}
              />
            </button>
          );
        })}
        {shown && (
          <p
            style={{ top: mapPosition(shown).top }}
            className="pointer-events-none absolute left-1/2 z-20 -mt-4 -translate-x-1/2 -translate-y-full rounded-2xl bg-ink px-4 py-2 text-center whitespace-nowrap text-white"
          >
            <strong className="block">{shown.name}</strong>
            {priceText(shown)}
          </p>
        )}
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm">
        <Key color="var(--color-low)" label="Moins cher" />
        <Key color="var(--color-mid)" label="Dans la moyenne" />
        <Key color="var(--color-high)" label="Plus cher" />
        <Key color="white" label="Sans prix récent" />
      </ul>
    </div>
  );
}

function priceText(market: Market): string {
  return market.yearPrice === null
    ? "pas de prix récent"
    : `${formatPrice(market.yearPrice)} le kilo`;
}

function Key({ color, label }: { color: string; label: string }) {
  return (
    <li className="flex items-center gap-2">
      <span className="size-3 rounded-full" style={{ background: color }} />
      {label}
    </li>
  );
}
