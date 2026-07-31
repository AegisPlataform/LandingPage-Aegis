import type { ReactNode } from "react";

/** Pure-CSS MacBook with a subtle 3D tilt. Children fill the screen. */
export function MacBookFrame({ children }: { children: ReactNode }) {
  return (
    <div className="macbook-wrap">
      <div className="macbook">
        <div className="macbook__lid">
          <span className="macbook__cam" aria-hidden="true" />
          <div className="macbook__screen">{children}</div>
        </div>
        <div className="macbook__base" aria-hidden="true" />
      </div>
    </div>
  );
}
