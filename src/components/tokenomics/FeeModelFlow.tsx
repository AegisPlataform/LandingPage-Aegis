import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ArrowRightIcon } from "@/components/ui/icons";
import { FEE_FLOW, FEE_EXPLAINERS } from "./tokenomics-data";

/** Vertical fee timeline + Burn / Treasury explainers. */
export function FeeModelFlow() {
  return (
    <>
      <div className="fee-flow">
        {FEE_FLOW.map((step, i) => {
          const Icon = step.icon;
          return (
            <RevealOnScroll key={step.label} delay={i * 80} className="fee-flow__item">
              <div className={`fee-step ${step.emphasis ? "fee-step--accent" : ""}`.trim()}>
                <span className="fee-step__icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <span className="fee-step__label">{step.label}</span>
              </div>
              {i < FEE_FLOW.length - 1 ? (
                <span className="fee-step__arrow" aria-hidden="true">
                  <ArrowRightIcon size={18} />
                </span>
              ) : null}
            </RevealOnScroll>
          );
        })}
      </div>

      <div className="fee-explainers">
        {FEE_EXPLAINERS.map((e, i) => {
          const Icon = e.icon;
          return (
            <RevealOnScroll key={e.title} delay={i * 90}>
              <div className="card card--hover fee-explainer">
                <span className="feature-card__icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </div>
            </RevealOnScroll>
          );
        })}
      </div>
    </>
  );
}
