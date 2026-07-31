import type { Metadata } from "next";

export const metadata: Metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Features</span>
        <h1 style={{ marginTop: 16 }}>Everything you need to automate trading</h1>
        <p className="placeholder-note">Features content in progress.</p>
      </div>
    </section>
  );
}
