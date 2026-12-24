import { useState } from "react";
import { formatPrice, type Market, rankMarkets } from "../lib/prices";

const SHORT = 5;

export function MarketRanking({ markets }: { markets: Market[] }) {
  const [showAll, setShowAll] = useState(false);
  const ranked = rankMarkets(markets);
  const highest = ranked.at(-1)?.yearPrice ?? 1;
  const groups = showAll
    ? [{ title: "Du moins cher au plus cher", markets: ranked }]
    : [
        { title: "Les moins chers", markets: ranked.slice(0, SHORT) },
        { title: "Les plus chers", markets: ranked.slice(-SHORT) },
      ];

  return (
    <>
      <div className={showAll ? "" : "grid gap-8 md:grid-cols-2"}>
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-semibold">{group.title}</h3>
            <ol className="mt-3 space-y-3">
              {group.markets.map((market) => (
                <li key={market.name}>
                  <div className="flex justify-between gap-4">
                    <span>
                      {market.name} <span className="text-muted">{market.region}</span>
                    </span>
                    <span className="tabular-nums">{formatPrice(market.yearPrice)}</span>
                  </div>
                  <div
                    className="mt-1 h-2 rounded-r bg-bar"
                    style={{ width: `${(market.yearPrice / highest) * 100}%` }}
                  />
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="mt-6 cursor-pointer rounded-md border border-ink px-4 py-2 font-medium"
        onClick={() => setShowAll(!showAll)}
      >
        {showAll ? "Réduire la liste" : `Voir les ${ranked.length} marchés`}
      </button>
    </>
  );
}
