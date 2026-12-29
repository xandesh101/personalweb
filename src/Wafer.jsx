// A wafer map: a few measured dies (outlined), the rest filled in by prediction.
// Illustrative values, not production data.
const SIZE = 13;
const CELL = 30;
const R = 214;
const COLORS = ["#2b1a78", "#4a32c9", "#7a5cff", "#b56cf0", "#ef7fb8", "#ffb49a"];
const MEASURED = new Set(["6,6", "6,1", "6,11", "1,6", "11,6", "3,3", "9,9", "3,9", "9,3", "6,4", "6,8", "4,6", "8,6"]);

const dies = [];
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    const dx = (x - 6) * (CELL + 2);
    const dy = (y - 6) * (CELL + 2);
    const far = Math.hypot(Math.abs(dx) + CELL / 2, Math.abs(dy) + CELL / 2);
    if (far > R - 6) continue;
    const field = 0.5 + 0.32 * Math.sin(dx / 88 + 0.7) + 0.3 * Math.cos(dy / 74 - dx / 190);
    const level = Math.max(0, Math.min(COLORS.length - 1, Math.floor(field * COLORS.length)));
    dies.push({ x: dx - CELL / 2, y: dy - CELL / 2, fill: COLORS[level], measured: MEASURED.has(`${x},${y}`), delay: Math.round(Math.hypot(dx, dy) * 4) });
  }
}

export default function Wafer() {
  return (
    <svg className="wafer" viewBox="-240 -240 480 480" role="img" aria-label="Wafer map. A few outlined squares are measured and the rest are predicted.">
      <circle cx="10" cy="14" r="226" fill="#d9ab00" />
      <circle r="226" fill="#17151c" />
      <circle r="219" fill="none" stroke="#5b5668" strokeWidth="2" />
      <path d="M-9 227 L0 213 L9 227Z" fill="#ffd21f" />
      {dies.map((d) => (
        <rect
          key={`${d.x},${d.y}`}
          className={d.measured ? undefined : "predicted"}
          style={d.measured ? undefined : { animationDelay: `${d.delay}ms` }}
          x={d.x}
          y={d.y}
          width={CELL}
          height={CELL}
          rx="2"
          fill={d.fill}
          stroke={d.measured ? "#fff" : "none"}
          strokeWidth="3"
        />
      ))}
    </svg>
  );
}
