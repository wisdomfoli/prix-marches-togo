import { lazy, Suspense, useState } from "react";
import { MarketList } from "./components/market-list";
import { MarketMap } from "./components/market-map";
import { Pills } from "./components/pills";
import { PriceTable } from "./components/price-table";
import { ProductTiles } from "./components/product-tiles";
import {
  chartRows,
  months,
  ofMonth,
  type Product,
  priceLevels,
  products,
  rankMarkets,
  version,
} from "./lib/prices";

// Recharts est lourd : il se charge après le reste, pour les connexions lentes.
const PriceChart = lazy(() => import("./components/price-chart"));

const PERIODS = [
  { label: "2 ans", value: 24 },
  { label: "5 ans", value: 60 },
  { label: "Depuis 2015", value: months.length },
];

const REPOSITORY = "https://github.com/wisdomfoli/prix-marches-togo";
const DATASET = "https://doi.org/10.48529/2ZH0-JF55";

export function App() {
  const [productId, setProductId] = useState("maize");
  // Trois places fixes : un marché garde sa couleur quand on en retire un autre.
  const [slots, setSlots] = useState<(string | null)[]>(["Akodésséwa", "Dapaong", null]);
  const [period, setPeriod] = useState(60);

  const product = products.find((item) => item.id === productId) ?? (products[0] as Product);
  const selected = slots.map((name) => product.markets.find((market) => market.name === name));
  const ranked = rankMarkets(product.markets);
  const levels = priceLevels(ranked);
  const rows = chartRows(product, selected, months.length - period);

  function toggleMarket(name: string) {
    const current = slots.indexOf(name);
    const free = selected.indexOf(undefined);
    // Quand les trois places sont prises, le nouveau marché remplace le dernier.
    const target = current >= 0 ? current : free >= 0 ? free : slots.length - 1;
    setSlots(slots.map((old, i) => (i === target ? (current >= 0 ? null : name) : old)));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
      <header>
        <p className="font-bold text-leaf">Prix des marchés du Togo</p>
        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
          Trouve où acheter moins cher
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Compare le maïs, le riz local et le haricot sur une quarantaine de marchés. Les derniers
          prix datent {ofMonth(months.at(-1) ?? "")}.
        </p>
      </header>

      <main>
        <div className="mt-8">
          <ProductTiles products={products} value={product.id} onChange={setProductId} />
        </div>

        <section className="mt-14 grid items-center gap-8 md:grid-cols-[2fr_3fr]">
          <MarketMap
            markets={product.markets}
            levels={levels}
            selected={selected}
            onToggle={toggleMarket}
          />
          <div className="rounded-4xl bg-white p-4 md:p-8">
            <h2 className="px-2 text-2xl font-bold">{product.label} : les prix par marché</h2>
            <p className="mt-1 mb-5 px-2 text-muted">
              Prix au kilo sur 12 mois, avec l'écart à la moyenne. Touche un marché pour voir son
              évolution plus bas.
            </p>
            <MarketList
              key={product.id}
              ranked={ranked}
              levels={levels}
              selected={selected}
              onToggle={toggleMarket}
            />
          </div>
        </section>

        <section className="mt-8 rounded-4xl bg-white p-4 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 px-2">
            <h2 className="text-2xl font-bold">{product.label} : l'évolution du prix</h2>
            <Pills label="Période" options={PERIODS} value={period} onChange={setPeriod} />
          </div>
          <ul className="mt-5 flex flex-wrap gap-2 px-2">
            {selected.map(
              (market, slot) =>
                market && (
                  <li key={market.name}>
                    <button
                      type="button"
                      className="flex cursor-pointer items-center gap-2 rounded-full bg-field py-1.5 pr-3 pl-4 font-medium"
                      aria-label={`Retirer ${market.name} du graphique`}
                      onClick={() => toggleMarket(market.name)}
                    >
                      <LineKey color={`var(--color-series-${slot + 1})`} />
                      {market.name}
                      <span aria-hidden="true">×</span>
                    </button>
                  </li>
                ),
            )}
            <li className="flex items-center gap-2 py-1.5 pl-2 text-muted">
              <LineKey color="var(--color-muted)" />
              Moyenne de tous les marchés
            </li>
          </ul>
          <div className="mt-6 h-85">
            <Suspense fallback={<p className="px-2 text-muted">Chargement du graphique…</p>}>
              <PriceChart rows={rows} selected={selected} />
            </Suspense>
          </div>
          <div className="px-2">
            <p className="mt-2 text-sm text-muted">
              Francs CFA le kilo. Trait plein : prix relevé sur le marché. Pointillés : prix estimé.
            </p>
            <PriceTable rows={rows} selected={selected} />
          </div>
        </section>
      </main>

      <footer className="mt-8 rounded-4xl bg-leaf p-6 text-white md:p-10">
        <h2 className="text-2xl font-bold">D'où viennent ces prix ?</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <p>
            Les relevés viennent surtout du Programme alimentaire mondial et de la FAO. La Banque
            mondiale les rassemble, corrige les valeurs aberrantes et estime les prix manquants avec
            un modèle.
          </p>
          <p>
            Ce site garde les marchés relevés au moins 100 fois. La moyenne donne le même poids à
            chacun. Le prix que tu trouveras sur place aujourd'hui peut être différent.
          </p>
        </div>
        <p className="mt-6 text-sm">
          Source : Andrée, B. P. J. (2021). Monthly food price estimates by product and market,
          version {version}. Banque mondiale.{" "}
          <a className="underline" href={DATASET} target="_blank" rel="noreferrer">
            Jeu de données
          </a>
          ,{" "}
          <a className="underline" href={REPOSITORY} target="_blank" rel="noreferrer">
            code du projet
          </a>
          .
        </p>
      </footer>
    </div>
  );
}

function LineKey({ color }: { color: string }) {
  return <span className="h-1 w-4 rounded-full" style={{ background: color }} aria-hidden="true" />;
}
