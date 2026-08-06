"use client";

import type { CSSProperties } from "react";
import { useInView } from "@/lib/use-in-view";
import { ALLOCATIONS } from "./tokenomics-data";

/**
 * Animated horizontal allocation bars (no pie charts). Bars fill from 0 to
 * their target width once the list scrolls into view, staggered by index.
 * The percentage is also present as text, so the data is never animation-only.
 * Reduced-motion renders every bar at full width instantly (handled in CSS).
 */
export function AllocationBars() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={`alloc-list ${inView ? "is-visible" : ""}`.trim()}>
      {ALLOCATIONS.map((a, i) => (
        <div
          key={a.label}
          className="alloc-row"
          style={{ "--alloc-delay": `${i * 90}ms` } as CSSProperties}
        >
          <div className="alloc-row__head">
            <span className="alloc-row__label">{a.label}</span>
            <span className="alloc-row__pct mono">{a.percent}%</span>
          </div>
          <div className="alloc-bar" aria-hidden="true">
            <span
              className="alloc-bar__fill"
              style={{ "--alloc-target": `${a.percent}%` } as CSSProperties}
            />
          </div>
          <p className="alloc-row__desc">{a.description}</p>
        </div>
      ))}
    </div>
  );
}
