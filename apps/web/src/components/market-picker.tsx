import type { Market } from "../lib/prices";

type Props = {
  markets: Market[];
  selected: (Market | undefined)[];
  onAdd: (name: string) => void;
  onRemove: (name: string) => void;
};

export function MarketPicker({ markets, selected, onAdd, onRemove }: Props) {
  const available = markets.filter((market) => !selected.includes(market));
  const regions = [...new Set(available.map((market) => market.region))].sort();
  const full = selected.every(Boolean);

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {selected.map(
        (market, slot) =>
          market && (
            <span key={market.name} className="flex items-center gap-2">
              <LineKey color={`var(--series-${slot + 1})`} />
              {market.name}
              <button
                type="button"
                className="size-8 cursor-pointer rounded-md text-muted hover:text-ink"
                aria-label={`Retirer ${market.name}`}
                onClick={() => onRemove(market.name)}
              >
                ×
              </button>
            </span>
          ),
      )}
      <span className="flex items-center gap-2 text-muted">
        <LineKey color="var(--muted)" />
        Moyenne des marchés suivis
      </span>
      {!full && (
        <select
          aria-label="Ajouter un marché"
          className="max-w-56 rounded-md border border-line bg-surface px-3 py-2"
          value=""
          onChange={(event) => onAdd(event.target.value)}
        >
          <option value="" disabled>
            Ajouter un marché
          </option>
          {regions.map((region) => (
            <optgroup key={region} label={region}>
              {available
                .filter((market) => market.region === region)
                .map((market) => (
                  <option key={market.name} value={market.name}>
                    {market.name} ({market.prefecture})
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      )}
    </div>
  );
}

function LineKey({ color }: { color: string }) {
  return <span className="h-0.5 w-5" style={{ background: color }} aria-hidden="true" />;
}
