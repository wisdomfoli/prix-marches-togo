/** Dessins des produits, faits pour ce site. */
export function Illustration({ product }: { product: string }) {
  const Drawing = { maize: Maize, rice: Rice, beans: Beans }[product];
  return Drawing ? (
    <svg viewBox="0 0 120 120" className="size-28 shrink-0 md:size-32" aria-hidden="true">
      <Drawing />
    </svg>
  ) : null;
}

const COB = "M60 8c17 0 23 24 23 48S76 104 60 104 37 80 37 56 43 8 60 8Z";
const KERNEL_ROWS = [0, 1, 2, 3, 4, 5, 6, 7];

function Maize() {
  return (
    <g transform="rotate(24 60 60)">
      <clipPath id="cob">
        <path d={COB} />
      </clipPath>
      <path d={COB} fill="#f5a70a" />
      {KERNEL_ROWS.flatMap((row) =>
        [-1, 0, 1].map((column) => (
          <rect
            key={`${row}${column}`}
            x={60 + column * 12.5 - 5}
            y={17 + row * 9.5 + (column === 0 ? -2 : 1)}
            width="10"
            height="7.5"
            rx="3.5"
            fill="#ffe07a"
            clipPath="url(#cob)"
          />
        )),
      )}
      <path d="M58 116C34 108 24 84 28 48c14 14 26 36 32 68Z" fill="#2f8f4e" />
      <path d="M62 116c24-8 34-32 30-68-14 14-26 36-32 68Z" fill="#17643a" />
    </g>
  );
}

const GRAINS = [
  [34, 47, -20],
  [46, 37, 15],
  [60, 31, -35],
  [74, 37, 30],
  [86, 47, -10],
  [52, 49, 40],
  [68, 48, -25],
  [60, 42, 5],
] as const;

function Rice() {
  return (
    <>
      <path d="M18 60c4-24 22-38 42-38s38 14 42 38Z" fill="#ffffff" />
      {GRAINS.map(([x, y, angle]) => (
        <ellipse
          key={`${x}${y}`}
          cx={x}
          cy={y}
          rx="6"
          ry="2.6"
          fill="#d5e3e8"
          transform={`rotate(${angle} ${x} ${y})`}
        />
      ))}
      <path d="M10 58h100c0 26-18 46-50 46S10 84 10 58Z" fill="#1f6f9f" />
      <path d="M14 72h92c-1 4-3 8-5 11H19c-2-3-4-7-5-11Z" fill="#ffd45c" />
      <rect x="42" y="101" width="36" height="9" rx="4.5" fill="#17567d" />
    </>
  );
}

const BEANS = [
  [38, 34, -18, "#fff4e4"],
  [84, 44, 28, "#a8432a"],
  [30, 78, 24, "#a8432a"],
  [74, 88, -14, "#fff4e4"],
] as const;

function Beans() {
  return BEANS.map(([x, y, angle, fill]) => (
    <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d="M-26 2C-28 -12 -14 -18 -6 -14 -2 -12 2 -12 6 -14 14 -18 28 -12 26 2 24 14 12 18 0 18S-24 14 -26 2Z"
        fill={fill}
      />
      <ellipse cy="-9" rx="7" ry="4" fill={fill === "#a8432a" ? "#fff4e4" : "#15301f"} />
    </g>
  ));
}
