/**
 * Decorative hand-drawn performance chart (no chart library). Gold line with a
 * soft area fill. Purely presentational.
 */
export function HeroChart({ height = 200 }: { height?: number }) {
  const line =
    "M0,172 C 40,160 62,150 92,150 C 122,150 132,166 162,160 C 196,152 202,120 232,122 C 266,124 272,140 302,132 C 336,123 352,96 386,100 C 416,103 422,116 452,108 C 486,99 496,70 526,74 C 556,78 566,86 600,72 C 618,64 628,58 636,54";
  const area = `${line} L640,220 L0,220 Z`;

  return (
    <svg
      viewBox="0 0 640 220"
      width="100%"
      height={height}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <defs>
        <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--gold-bright)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[40, 90, 140, 190].map((y) => (
        <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="var(--chart-grid)" strokeWidth="1" />
      ))}

      <path d={area} fill="url(#heroArea)" />
      <path
        d={line}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="636" cy="54" r="8" fill="var(--accent-bright)" opacity="0.22" />
      <circle cx="636" cy="54" r="3.2" fill="var(--accent-bright)" />
    </svg>
  );
}
