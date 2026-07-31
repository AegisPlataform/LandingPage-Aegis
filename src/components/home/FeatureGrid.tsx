import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { BotIcon, ChartIcon, GaugeIcon, BoltIcon, LockIcon } from "@/components/ui/icons";

const FEATURES = [
  {
    icon: <BotIcon size={26} />,
    title: "Smart Automation",
    body: "Create and run ready-made or custom strategies that operate 24/7 for you.",
  },
  {
    icon: <ChartIcon size={26} />,
    title: "Pro Charts",
    body: "Advanced tools and indicators for precise market analysis.",
  },
  {
    icon: <GaugeIcon size={26} />,
    title: "Risk Management",
    body: "Stop loss, take profit, trailing stop and smart per-symbol limits.",
  },
  {
    icon: <BoltIcon size={26} />,
    title: "Fast Execution",
    body: "Low-latency infrastructure that executes strategies with precision.",
  },
  {
    icon: <LockIcon size={26} />,
    title: "Total Security",
    body: "Wallet-first, non-custodial, KMS encryption and secure infrastructure.",
  },
];

export function FeatureGrid() {
  return (
    <section className="section">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Platform"
          title="Everything you need to trade on autopilot"
          description="A complete stack — automation, analytics, risk and security — engineered as one system."
          align="center"
        />
        <RevealOnScroll>
          <div className="features-strip">
            {FEATURES.map((f) => (
              <div key={f.title} className="fstrip-item">
                <span className="fstrip-item__icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
