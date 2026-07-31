import type { Metadata } from "next";

export const metadata: Metadata = { title: "Integrations" };

export default function IntegrationsPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Integrations</span>
        <h1 style={{ marginTop: 16 }}>Connect your exchanges and wallets</h1>
        <p className="placeholder-note">Integrations content in progress.</p>
      </div>
    </section>
  );
}
