import Image from "next/image";
import type { CSSProperties } from "react";

type Props = {
  size?: number;
  withWordmark?: boolean;
  className?: string;
  style?: CSSProperties;
};

/**
 * Official Aegis brand mark (the metallic shield). Rendered inside a dark
 * rounded tile so the logo's baked-in dark background blends seamlessly in both
 * light and dark themes.
 */
export function AegisLogo({ size = 34, withWordmark = false, className, style }: Props) {
  const tile = (
    <span className="aegis-logo__tile" style={{ width: size, height: size }}>
      <Image
        src="/brand/aegis-mark.png"
        alt="Aegis"
        width={size}
        height={size}
        className="aegis-logo__img"
      />
    </span>
  );

  if (!withWordmark) {
    return (
      <span className={className} style={{ display: "inline-flex", ...style }}>
        {tile}
      </span>
    );
  }

  return (
    <span className={`brand ${className ?? ""}`.trim()} style={style}>
      {tile}
      <span className="brand__word">AEGIS</span>
    </span>
  );
}
