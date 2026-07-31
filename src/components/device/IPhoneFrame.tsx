import type { ReactNode } from "react";

/** Pure-CSS iPhone with dynamic island + side buttons. Children fill the screen. */
export function IPhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="iphone-wrap">
      <div className="iphone">
        <span className="iphone__btn iphone__btn--l1" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--l2" aria-hidden="true" />
        <span className="iphone__btn iphone__btn--r" aria-hidden="true" />
        <div className="iphone__screen">
          <span className="iphone__island" aria-hidden="true" />
          {children}
        </div>
      </div>
    </div>
  );
}
