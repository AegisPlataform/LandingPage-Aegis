import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SUPPLY_METRICS } from "./tokenomics-data";

/** The four supply/utility metric cards. Reused by the home teaser and page. */
export function TokenMetricCards() {
  return (
    <div className="token-metrics">
      {SUPPLY_METRICS.map((m, i) => {
        const Icon = m.icon;
        return (
          <RevealOnScroll key={m.title} delay={i * 90}>
            <div className="token-metric card card--hover">
              <span className="token-metric__icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span className="token-metric__title">{m.title}</span>
              <span className="token-metric__value mono">{m.value}</span>
              <p className="token-metric__desc">{m.description}</p>
            </div>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
