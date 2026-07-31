import type { Metadata } from "next";

export const metadata: Metadata = { title: "Security" };

export default function SecurityPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Security</span>
        <h1 style={{ marginTop: 16 }}>Non-custodial by design</h1>
        <p className="placeholder-note">Security content in progress.</p>
      </div>
    </section>
  );
}
