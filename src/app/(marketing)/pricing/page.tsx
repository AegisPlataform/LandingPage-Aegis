import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Pricing</span>
        <h1 style={{ marginTop: 16 }}>No subscription. Pay per operation.</h1>
        <p className="placeholder-note">Pricing content in progress.</p>
      </div>
    </section>
  );
}
