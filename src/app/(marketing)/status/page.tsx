import type { Metadata } from "next";
import { CheckCircleIcon } from "@/components/ui/icons";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export const metadata: Metadata = {
  title: "Status",
  description:
    "An illustrative snapshot of the health of the services that power the Aegis trading platform.",
};

const SERVICES = [
  "API Gateway",
  "Trading Core",
  "Quant Engine",
  "Market Data (Binance)",
  "Telegram Bot",
  "Dashboard",
  "Documentation",
];

export default function StatusPage() {
  return (
    <>
      <section className="section">
        <div
          className="container container-narrow"
          style={{ textAlign: "center" }}
        >
          <span className="eyebrow">Status</span>
          <h1 style={{ marginTop: 16 }}>System status</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            A quick look at the health of the services that power Aegis.
          </p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container container-narrow">
          <RevealOnScroll>
            <div className="status-banner">
              <CheckCircleIcon size={24} />
              <span>All systems operational</span>
            </div>
          </RevealOnScroll>

          <div className="status-list" style={{ marginTop: 24 }}>
            {SERVICES.map((service) => (
              <div className="status-row" key={service}>
                <span>{service}</span>
                <span className="status-row__ok">Operational</span>
              </div>
            ))}
          </div>

          <p
            className="lead"
            style={{ marginTop: 24, fontSize: "0.95rem", opacity: 0.75 }}
          >
            Note: this page is an illustrative snapshot and does not yet reflect
            real-time monitoring. A live status feed is coming soon.
          </p>
        </div>
      </section>
    </>
  );
}
