// Decorative motifs reused from the original site: the four-point sparkles from the
// journey tiles, the gold brush of the logo, and gold speckles.

type Props = { className?: string };

export function Sparkle({ className, color = "#c9993f" }: Props & { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" fill={color} />
    </svg>
  );
}

export function BrushStroke({ className }: Props) {
  return (
    <svg viewBox="0 0 300 40" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        d="M4 22C40 9 92 6 150 8C206 10 256 7 296 14C292 20 297 26 290 31C240 35 190 30 140 33C92 36 44 34 8 31C2 28 6 25 4 22Z"
        fill="#e3c27a"
      />
      <path d="M20 14C80 10 150 11 230 12" stroke="#d4ab55" strokeWidth="1.2" fill="none" opacity="0.6" />
      <path d="M30 28C100 30 170 27 270 26" stroke="#efd59c" strokeWidth="1.4" fill="none" opacity="0.7" />
    </svg>
  );
}

const dots: [number, number, number][] = [
  [30, 8, 3.2], [42, 20, 2], [24, 30, 2.6], [50, 36, 1.6], [36, 44, 3.6], [58, 52, 2.2], [20, 58, 1.8],
  [44, 64, 2.8], [62, 72, 1.4], [32, 78, 2.2], [52, 88, 3], [16, 92, 1.5], [40, 100, 1.8], [60, 108, 2.4],
  [28, 116, 2.8], [48, 126, 1.6], [36, 140, 2.2], [66, 30, 1.3], [12, 40, 1.2], [70, 94, 1.6],
];

export function GoldDots({ className }: Props) {
  return (
    <svg viewBox="0 0 80 150" className={className} aria-hidden>
      {dots.map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#d9b25c" : "#c9993f"} opacity={0.85} />
      ))}
    </svg>
  );
}
