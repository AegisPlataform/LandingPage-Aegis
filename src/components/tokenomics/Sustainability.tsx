import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SUSTAINABILITY } from "./tokenomics-data";

/** Four long-term sustainability feature cards. */
export function Sustainability() {
  return (
    <div className="spec-grid">
      {SUSTAINABILITY.map((s, i) => {
        const Icon = s.icon;
        return (
          <RevealOnScroll key={s.title} delay={(i % 4) * 80}>
            <FeatureCard icon={<Icon size={22} />} title={s.title} className="sustain-card">
              {s.body}
            </FeatureCard>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
