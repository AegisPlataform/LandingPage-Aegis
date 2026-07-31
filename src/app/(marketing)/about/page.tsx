import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">About</span>
        <h1 style={{ marginTop: 16 }}>Built for traders who value control</h1>
        <p className="placeholder-note">About content in progress.</p>
      </div>
    </section>
  );
}
