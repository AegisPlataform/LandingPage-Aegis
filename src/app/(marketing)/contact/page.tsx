import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Contact</span>
        <h1 style={{ marginTop: 16 }}>Get in touch</h1>
        <p className="placeholder-note">Contact content in progress.</p>
      </div>
    </section>
  );
}
