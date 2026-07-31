import type { Metadata } from "next";

export const metadata: Metadata = { title: "Status" };

export default function StatusPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Status</span>
        <h1 style={{ marginTop: 16 }}>All systems operational</h1>
        <p className="placeholder-note">Status content in progress.</p>
      </div>
    </section>
  );
}
