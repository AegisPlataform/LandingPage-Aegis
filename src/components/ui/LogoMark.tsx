import type { CSSProperties } from "react";

type Props = {
  size?: number;
  withWordmark?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * Aegis brand mark — a gold shield with a negative "A". The gradient stops use
 * theme tokens so the mark flips with the active theme. A single fixed gradient
 * id is shared across instances (identical defs, so duplication is cosmetic).
 */
export function LogoMark({ size = 28, withWordmark = false, className, style }: Props) {
  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="aegisMark" x1="16" y1="2" x2="16" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
      </defs>
      <path
        d="M16 2.5 L27 6.2 V15.6 C27 22.5 22.1 26.8 16 29.6 C9.9 26.8 5 22.5 5 15.6 V6.2 Z"
        fill="url(#aegisMark)"
      />
      <path
        d="M16 8.6 L21 22 L18.1 22 L17.15 19.2 L14.85 19.2 L13.9 22 L11 22 Z M15.45 16.9 L16.55 16.9 L16 15.1 Z"
        fill="var(--accent-contrast)"
        fillRule="evenodd"
      />
    </svg>
  );

  if (!withWordmark) {
    return (
      <span className={className} style={{ display: "inline-flex", ...style }}>
        {mark}
      </span>
    );
  }

  return (
    <span className={`brand ${className ?? ""}`.trim()} style={style}>
      {mark}
      <span className="brand__word">AEGIS</span>
    </span>
  );
}
