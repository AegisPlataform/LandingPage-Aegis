import type { Metadata } from "next";

export const metadata: Metadata = { title: "Roadmap" };

export default function RoadmapPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Roadmap</span>
        <h1 style={{ marginTop: 16 }}>The road ahead</h1>
        <p className="placeholder-note">3D roadmap in progress.</p>
      </div>
    </section>
  );
}
