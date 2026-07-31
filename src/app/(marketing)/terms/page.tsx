import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <section className="section">
      <div className="container prose-mkt">
        <span className="eyebrow">Legal</span>
        <h1 style={{ marginTop: 16 }}>Terms of Service</h1>
        <p className="placeholder-note">Terms content in progress.</p>
      </div>
    </section>
  );
}
