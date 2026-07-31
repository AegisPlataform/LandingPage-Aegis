/**
 * Glowing 3D shield-with-lock emblem — the "protection" hero of the
 * non-custodial section. Dark metallic body, bright gold frame + padlock,
 * orbital rings, a downward light cone and floating gold particles. Fully
 * theme-aware and resolution-independent (no raster assets).
 */
export function ShieldEmblem({ className }: { className?: string }) {
  return (
    <svg
      className={`shield-emblem ${className ?? ""}`.trim()}
      viewBox="0 0 380 440"
      fill="none"
      role="img"
      aria-label="Aegis security shield"
    >
      <defs>
        <radialGradient id="se-glow" cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor="var(--gold-bright)" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="var(--gold)" stopOpacity="0.14" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="se-frame" x1="110" y1="44" x2="290" y2="366" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6d78d" />
          <stop offset="0.5" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="#8a6a2f" />
        </linearGradient>
        <linearGradient id="se-body" x1="190" y1="60" x2="190" y2="352" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2b2e35" />
          <stop offset="0.5" stopColor="#111318" />
          <stop offset="1" stopColor="#06070a" />
        </linearGradient>
        <linearGradient id="se-lock" x1="160" y1="150" x2="220" y2="260" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
        <linearGradient id="se-ray" x1="190" y1="250" x2="190" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--gold-bright)" stopOpacity="0.55" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
        <filter id="se-blur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* ambient glow */}
      <ellipse cx="190" cy="205" rx="185" ry="185" fill="url(#se-glow)" />

      {/* orbital rings */}
      <g fill="none" stroke="url(#se-frame)">
        <ellipse cx="190" cy="308" rx="168" ry="50" strokeWidth="1.4" opacity="0.45" />
        <ellipse
          cx="190"
          cy="308"
          rx="124"
          ry="34"
          strokeWidth="1"
          opacity="0.32"
          transform="rotate(-9 190 308)"
        />
      </g>

      {/* downward light cone + rays */}
      <path d="M152 300 L120 440 L260 440 L228 300 Z" fill="url(#se-ray)" filter="url(#se-blur)" />
      <g stroke="url(#se-ray)" strokeWidth="2" strokeLinecap="round">
        <line x1="190" y1="292" x2="190" y2="432" />
        <line x1="190" y1="292" x2="150" y2="424" />
        <line x1="190" y1="292" x2="230" y2="424" />
      </g>

      {/* shield frame + dark body */}
      <path
        d="M190 44 L312 84 V208 C312 290 262 338 190 368 C118 338 68 290 68 208 V84 Z"
        fill="url(#se-frame)"
      />
      <path
        d="M190 61 L297 96 V205 C297 279 253 323 190 351 C127 323 83 279 83 205 V96 Z"
        fill="url(#se-body)"
      />
      {/* top bevel highlight */}
      <path d="M190 61 L297 96 V150 C248 122 132 122 83 150 V96 Z" fill="#ffffff" opacity="0.06" />

      {/* padlock */}
      <path
        d="M165 197 V178 a25 25 0 0 1 50 0 V197"
        fill="none"
        stroke="url(#se-lock)"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <rect x="150" y="195" width="80" height="66" rx="14" fill="url(#se-lock)" />
      <circle cx="190" cy="222" r="9" fill="#0a0b0d" />
      <rect x="186" y="226" width="8" height="18" rx="4" fill="#0a0b0d" />

      {/* particles */}
      <g fill="var(--gold-bright)">
        <circle cx="96" cy="252" r="3" opacity="0.9" />
        <circle cx="286" cy="252" r="3" opacity="0.9" />
        <circle cx="118" cy="336" r="2.6" opacity="0.7" />
        <circle cx="264" cy="328" r="2.6" opacity="0.7" />
        <circle cx="66" cy="304" r="2" opacity="0.55" />
        <circle cx="316" cy="304" r="2" opacity="0.55" />
        <circle cx="150" cy="368" r="2" opacity="0.5" />
        <circle cx="236" cy="366" r="2" opacity="0.5" />
        <circle cx="190" cy="410" r="2.6" opacity="0.6" />
        <circle cx="110" cy="200" r="2" opacity="0.5" />
        <circle cx="272" cy="196" r="2" opacity="0.5" />
      </g>
    </svg>
  );
}
