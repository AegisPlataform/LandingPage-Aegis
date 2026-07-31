import type { ReactNode } from "react";

/** Eyebrow pill (e.g. "CRYPTO AUTOMATION PLATFORM"). */
export function Badge({ children, dot = true }: { children: ReactNode; dot?: boolean }) {
  return (
    <span className="pill">
      {dot ? (
        <span
          aria-hidden="true"
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "var(--accent)",
            boxShadow: "0 0 8px var(--accent)",
          }}
        />
      ) : null}
      {children}
    </span>
  );
}
