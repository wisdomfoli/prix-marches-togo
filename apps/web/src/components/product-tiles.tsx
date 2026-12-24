import { formatPrice, type Product } from "../lib/prices";
import { Illustration } from "./illustrations";

type Props = { products: Product[]; value: string; onChange: (id: string) => void };

export function ProductTiles({ products, value, onChange }: Props) {
  return (
    <fieldset className="grid gap-4 md:grid-cols-3">
      <legend className="sr-only">Choisis un produit</legend>
      {products.map((product) => {
        const change = Math.round(Math.abs(product.yearlyChange) * 100);
        const selected = product.id === value;
        return (
          <label
            key={product.id}
            style={{ background: `var(--color-${product.id})` }}
            className="relative flex cursor-pointer items-center justify-between overflow-hidden rounded-4xl p-6 ring-ink ring-inset has-checked:ring-4 has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
          >
            <input
              type="radio"
              name="product"
              className="sr-only"
              aria-label={product.label}
              checked={selected}
              onChange={() => onChange(product.id)}
            />
            <span>
              <span className="block text-lg font-semibold">{product.label}</span>
              <span className="mt-1 block text-4xl font-extrabold tracking-tight">
                {formatPrice(product.average.at(-1) ?? 0)}
              </span>
              <span className="block">le kilo</span>
              <span className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold">
                {product.yearlyChange < 0 ? "↓" : "↑"} {change}&nbsp;% en un an
              </span>
            </span>
            <Illustration product={product.id} />
          </label>
        );
      })}
    </fieldset>
  );
}
