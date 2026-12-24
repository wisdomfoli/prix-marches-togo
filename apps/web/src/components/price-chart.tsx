import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { type ChartRow, formatMonth, formatPrice, type Market, priceTicks } from "../lib/prices";

type Props = { rows: ChartRow[]; selected: (Market | undefined)[] };

export default function PriceChart({ rows, selected }: Props) {
  const januaries = rows.map((row) => row.month).filter((month) => month.endsWith("-01"));

  const ticks = priceTicks(rows);

  return (
    <ResponsiveContainer width="100%" height={340}>
      <LineChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--color-line)" />
        <XAxis
          dataKey="month"
          ticks={januaries}
          tickFormatter={(month: string) => month.slice(0, 4)}
          tick={{ fill: "var(--color-muted)", fontSize: 13 }}
          tickLine={false}
          axisLine={{ stroke: "var(--color-line)" }}
          minTickGap={16}
        />
        <YAxis
          width={52}
          ticks={ticks}
          domain={[0, ticks.at(-1) ?? 0]}
          tickFormatter={(price: number) => price.toLocaleString("fr-FR")}
          tick={{ fill: "var(--color-muted)", fontSize: 13 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          isAnimationActive={false}
          cursor={{ stroke: "var(--color-muted)" }}
          content={({ active, payload }) => {
            const row = payload?.[0]?.payload as ChartRow | undefined;
            return active && row ? <Readout row={row} selected={selected} /> : null;
          }}
        />
        <Line dataKey="average" stroke="var(--color-muted)" {...lineStyle} />
        {selected.flatMap((market, slot) =>
          market
            ? [
                <Line
                  key={`${market.name}-dashed`}
                  dataKey={`dashed${slot}`}
                  stroke={`var(--color-series-${slot + 1})`}
                  strokeDasharray="2 4"
                  {...lineStyle}
                />,
                <Line
                  key={`${market.name}-solid`}
                  dataKey={`solid${slot}`}
                  stroke={`var(--color-series-${slot + 1})`}
                  {...lineStyle}
                />,
              ]
            : [],
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}

const lineStyle = {
  type: "linear",
  strokeWidth: 2.5,
  dot: false,
  isAnimationActive: false,
} as const;

function Readout({ row, selected }: { row: ChartRow; selected: (Market | undefined)[] }) {
  return (
    <div className="rounded-2xl bg-ink px-4 py-3 text-sm text-white">
      <p className="text-white/75">{formatMonth(row.month)}</p>
      {selected.map((market, slot) => {
        if (!market) return null;
        const surveyed = row[`solid${slot}`];
        const price = surveyed ?? row[`dashed${slot}`];
        return (
          <p key={market.name} className="flex items-center gap-2">
            <span className="h-0.5 w-3" style={{ background: `var(--color-series-${slot + 1})` }} />
            <strong>{formatPrice(Number(price))}</strong> {market.name}
            {surveyed === null && <span className="text-white/75">(estimé)</span>}
          </p>
        );
      })}
      <p className="flex items-center gap-2">
        <span className="h-0.5 w-3 bg-white/60" />
        <strong>{formatPrice(row.average)}</strong> Moyenne
      </p>
    </div>
  );
}
