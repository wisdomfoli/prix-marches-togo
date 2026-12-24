import type { Product } from "../lib/prices";

type Props = { products: Product[]; value: string; onChange: (id: string) => void };

export function ProductPicker({ products, value, onChange }: Props) {
  return (
    <fieldset className="flex flex-wrap gap-2">
      <legend className="sr-only">Produit</legend>
      {products.map((product) => (
        <label
          key={product.id}
          className="cursor-pointer rounded-md border border-band-ink px-4 py-2 font-medium has-checked:bg-band-ink has-checked:text-band has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
        >
          <input
            type="radio"
            name="product"
            className="sr-only"
            checked={product.id === value}
            onChange={() => onChange(product.id)}
          />
          {product.label}
        </label>
      ))}
    </fieldset>
  );
}
