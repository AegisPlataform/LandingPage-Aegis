/**
 * Simple brand-coloured emblems that identify each supported venue in the
 * "works with" strip. These are minimal geometric marks in each brand's
 * signature colour — functional identifiers alongside the venue name, not
 * reproductions of any brand's artwork.
 */
import type { ReactNode } from "react";

export type Venue = { name: string; mark: ReactNode };

const g = (color: string, children: ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" style={{ color }}>
    {children}
  </svg>
);

const diamond = (cx: number, cy: number, h: number) =>
  `${cx},${cy - h} ${cx + h},${cy} ${cx},${cy + h} ${cx - h},${cy}`;

export const VENUES: Venue[] = [
  {
    name: "Binance",
    mark: g(
      "#F0B90B",
      <g fill="currentColor">
        <polygon points={diamond(12, 12, 3.6)} />
        <polygon points={diamond(12, 4.8, 2.6)} />
        <polygon points={diamond(12, 19.2, 2.6)} />
        <polygon points={diamond(4.8, 12, 2.6)} />
        <polygon points={diamond(19.2, 12, 2.6)} />
      </g>,
    ),
  },
  {
    name: "Bybit",
    mark: g(
      "#F7A600",
      <g fill="currentColor">
        <rect x="4" y="5" width="4" height="14" rx="1.4" />
        <rect x="10" y="5" width="4" height="9" rx="1.4" />
        <rect x="16" y="5" width="4" height="14" rx="1.4" opacity="0.55" />
      </g>,
    ),
  },
  {
    name: "OKX",
    mark: g(
      "#c9ccd1",
      <g fill="currentColor">
        <rect x="4" y="4" width="5" height="5" rx="1" />
        <rect x="15" y="4" width="5" height="5" rx="1" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
        <rect x="4" y="15" width="5" height="5" rx="1" />
        <rect x="15" y="15" width="5" height="5" rx="1" />
      </g>,
    ),
  },
  {
    name: "Coinbase",
    mark: g(
      "#0052FF",
      <g fill="currentColor">
        <circle cx="12" cy="12" r="10" />
        <rect x="8.5" y="8.5" width="7" height="7" rx="1.6" fill="var(--surface)" />
      </g>,
    ),
  },
  {
    name: "KuCoin",
    mark: g(
      "#24AE8F",
      <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4v16" />
        <path d="M7 12l7-7M7 12l7 7" />
      </g>,
    ),
  },
  {
    name: "Uniswap",
    mark: g(
      "#FF2E9A",
      <g fill="currentColor">
        <path d="M12 2.5c4 2 6 5 6 9.5a6 6 0 0 1-12 0c0-2 .7-3.4 1.7-4.4-.2 1.4.5 2.4 1.8 2.8-1-1.8-.4-4.3 2.5-5.9-.6 1.1-.4 1.9.3 2.3.2-2 .1-4.6-.6-6.3z" />
        <circle cx="14.4" cy="10.2" r="1" fill="var(--surface)" />
      </g>,
    ),
  },
  {
    name: "Jupiter",
    mark: g(
      "#5FE0C4",
      <g fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="6.5" fill="currentColor" fillOpacity="0.18" />
        <ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-24 12 12)" />
      </g>,
    ),
  },
];
