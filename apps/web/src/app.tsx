import { lazy, Suspense, useState } from "react";
import { MarketPicker } from "./components/market-picker";
import { MarketRanking } from "./components/market-ranking";
import { PriceTable } from "./components/price-table";
import { ProductPicker } from "./components/product-picker";
import { chartRows, formatMonth, formatPrice, months, type Product, products } from "./lib/prices";

// Recharts est lourd : il se charge après le texte, pour les connexions lentes.
const PriceChart = lazy(() => import("./components/price-chart"));

const PERIODS = [
  { label: "Depuis 2015", length: months.length },
  { label: "5 ans", length: 60 },
  { label: "2 ans", length: 24 },
];

const REPOSITORY = "https://github.com/wisdomfoli/prix-marches-togo";
const DATASET = "https://doi.org/10.48529/2ZH0-JF55";

export function App() {
  const [productId, setProductId] = useState("maize");
  // Trois places fixes : un marché garde sa couleur quand on en retire un autre.
  const [slots, setSlots] = useState<(string | null)[]>(["Akodésséwa", "Dapaong centre", null]);
  const [length, setLength] = useState(months.length);

  const product = products.find((item) => item.id === productId) ?? (products[0] as Product);
  const selected = slots.map((name) => product.markets.find((market) => market.name === name));
  const rows = chartRows(product, selected, months.length - length);

  function addMarket(name: string) {
    const free = selected.indexOf(undefined);
    setSlots(slots.map((current, slot) => (slot === free ? name : current)));
  }

  function removeMarket(name: string) {
    setSlots(slots.map((current) => (current === name ? null : current)));
  }

  return (
    <>
      <header className="bg-band text-band-ink">
        <div className="mx-auto max-w-5xl px-4 py-8 md:py-14">
          <h1 className="font-medium">Prix des marchés du Togo</h1>
          <Headline product={product} />
          <div className="mt-8">
            <ProductPicker products={products} value={product.id} onChange={setProductId} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-16 px-4 py-12">
        <section>
          <h2 className="font-title text-2xl font-semibold">L'évolution du prix au kilo</h2>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <MarketPicker
              markets={product.markets}
              selected={selected}
              onAdd={addMarket}
              onRemove={removeMarket}
            />
            <select
              aria-label="Période"
              className="rounded-md border border-line bg-surface px-3 py-2"
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
            >
              {PERIODS.map((period) => (
                <option key={period.label} value={period.length}>
                  {period.label}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-6 h-85">
            <Suspense fallback={<p className="text-muted">Chargement du graphique…</p>}>
              <PriceChart rows={rows} selected={selected} />
            </Suspense>
          </div>
          <p className="mt-2 text-sm text-muted">
            Prix en francs CFA. Trait plein : prix relevé sur le marché. Pointillés : prix estimé.
          </p>
          <PriceTable rows={rows} selected={selected} />
        </section>

        <section>
          <h2 className="font-title text-2xl font-semibold">Où c'est le moins cher</h2>
          <p className="mt-2 max-w-prose text-muted">
            Prix moyen au kilo sur les 12 derniers mois, pour les marchés encore relevés.
          </p>
          <div className="mt-6">
            <MarketRanking key={product.id} markets={product.markets} />
          </div>
        </section>

        <section className="max-w-prose space-y-4">
          <h2 className="font-title text-2xl font-semibold">D'où viennent ces prix</h2>
          <p>
            Les relevés viennent surtout du Programme alimentaire mondial et de la FAO. La Banque
            mondiale les rassemble, corrige les valeurs aberrantes et estime les prix manquants avec
            un modèle.
          </p>
          <p>
            Ce site garde les marchés relevés au moins 100 fois et s'arrête au dernier mois relevé.
            La moyenne donne le même poids à chaque marché. Un prix affiché ici ne garantit pas
            celui que tu trouveras sur place aujourd'hui.
          </p>
          <p className="text-sm text-muted">
            Source : Andrée, B. P. J. (2021). Monthly food price estimates by product and market,
            version 2026-12-14. Banque mondiale.{" "}
            <a className="underline" href={DATASET} target="_blank" rel="noreferrer">
              Jeu de données
            </a>
            ,{" "}
            <a className="underline" href={REPOSITORY} target="_blank" rel="noreferrer">
              code du projet
            </a>
            .
          </p>
        </section>
      </main>
    </>
  );
}

function Headline({ product }: { product: Product }) {
  const change = Math.round(Math.abs(product.yearlyChange) * 100);
  const direction = product.yearlyChange < 0 ? "de moins" : "de plus";

  return (
    <p className="mt-4 max-w-3xl font-title text-3xl leading-tight font-semibold text-balance md:text-5xl">
      Le kilo de {product.label.toLowerCase()} coûte en moyenne{" "}
      {formatPrice(product.average.at(-1) ?? 0)} en {formatMonth(months.at(-1) ?? "")},{" "}
      {`${change}\u00a0%`} {direction} qu'un an plus tôt.
    </p>
  );
}
