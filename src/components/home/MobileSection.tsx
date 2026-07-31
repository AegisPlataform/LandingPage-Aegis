import { IPhoneFrame } from "@/components/device/IPhoneFrame";
import { DashboardMock } from "@/components/device/DashboardMock";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { CheckCircleIcon } from "@/components/ui/icons";

const POINTS = [
  "Ready-made and fully customizable strategies",
  "Backtesting and parameter optimization",
  "Real-time monitoring of positions and PnL",
  "Smart alerts delivered through Telegram",
];

export function MobileSection() {
  return (
    <section className="section">
      <div className="container-wide mobile-section">
        <RevealOnScroll className="mobile-section__device">
          <IPhoneFrame>
            <DashboardMock variant="phone" />
          </IPhoneFrame>
        </RevealOnScroll>

        <div>
          <span className="eyebrow">On every device</span>
          <h2 style={{ marginTop: 16 }}>
            Your trading. <span style={{ color: "var(--accent)" }}>Your way.</span>
          </h2>
          <p className="lead" style={{ marginTop: 16, maxWidth: 500 }}>
            Configure, test and launch your strategies in a few taps. Watch results in real time and
            keep full control of your operations wherever you are.
          </p>
          <div className="check-list">
            {POINTS.map((p) => (
              <div key={p} className="check-item">
                <CheckCircleIcon size={20} />
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
