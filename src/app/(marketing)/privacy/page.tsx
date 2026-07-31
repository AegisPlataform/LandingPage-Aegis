import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <section className="section">
      <div className="container prose-mkt">
        <span className="eyebrow">Legal</span>
        <h1 style={{ marginTop: 16 }}>Privacy Policy</h1>
        <p className="placeholder-note">Privacy content in progress.</p>
      </div>
    </section>
  );
}
