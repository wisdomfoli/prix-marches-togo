import { type ChartRow, formatMonth, type Market } from "../lib/prices";

type Props = { rows: ChartRow[]; selected: (Market | undefined)[] };

export function PriceTable({ rows, selected }: Props) {
  return (
    <details className="mt-4">
      <summary className="inline-block cursor-pointer rounded-full bg-field px-4 py-2 font-medium">
        Voir les chiffres en tableau
      </summary>
      <div className="mt-2 max-h-96 overflow-auto rounded-2xl border border-line">
        <table className="w-full text-right tabular-nums">
          <thead className="sticky top-0 bg-white">
            <tr>
              <th className="px-3 py-2 text-left">Mois</th>
              {selected.map(
                (market) =>
                  market && (
                    <th key={market.name} className="px-3 py-2">
                      {market.name}
                    </th>
                  ),
              )}
              <th className="px-3 py-2">Moyenne</th>
            </tr>
          </thead>
          <tbody>
            {[...rows].reverse().map((row) => (
              <tr key={row.month} className="border-t border-line">
                <th className="px-3 py-1.5 text-left font-normal">{formatMonth(row.month)}</th>
                {selected.map((market, slot) => {
                  if (!market) return null;
                  const surveyed = row[`solid${slot}`];
                  return (
                    <td key={market.name} className="px-3 py-1.5">
                      {surveyed ?? `${row[`dashed${slot}`]} (estimé)`}
                    </td>
                  );
                })}
                <td className="px-3 py-1.5">{row.average}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
