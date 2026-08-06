import { Fragment } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ArrowRightIcon } from "@/components/ui/icons";
import { LIFECYCLE } from "./tokenomics-data";

/** Horizontal (desktop) / vertical (mobile) token lifecycle flow diagram. */
export function TokenLifecycle() {
  return (
    <div className="lifecycle">
      {LIFECYCLE.map((node, i) => {
        const Icon = node.icon;
        return (
          <Fragment key={node.label}>
            <RevealOnScroll delay={i * 70} className="lifecycle__item">
              <div className={`lifecycle-node ${node.emphasis ? "lifecycle-node--accent" : ""}`.trim()}>
                <span className="lifecycle-node__icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="lifecycle-node__label">{node.label}</span>
              </div>
            </RevealOnScroll>
            {i < LIFECYCLE.length - 1 ? (
              <span className="lifecycle-arrow" aria-hidden="true">
                <ArrowRightIcon size={18} />
              </span>
            ) : null}
          </Fragment>
        );
      })}
    </div>
  );
}
