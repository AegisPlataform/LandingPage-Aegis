import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoldButton } from "@/components/ui/GoldButton";
import { RoadmapExperience } from "@/components/roadmap/RoadmapExperience";
import { RoadmapFallback } from "@/components/roadmap/RoadmapFallback";
import { APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Where Aegis is headed — from a shipped foundation (wallet-first auth, Binance, 5 strategies) to multi-venue trading and on-chain intelligence.",
};

export default function RoadmapPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Roadmap</span>
          <h1 style={{ marginTop: 16 }}>The golden path ahead</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            What is shipped, what is in progress and what comes next. Drag the scene to explore —
            every phase is also documented in text below.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container-wide">
          <RoadmapExperience />
        </div>
        <div className="container" style={{ marginTop: 48 }}>
          <SectionHeading eyebrow="All phases" title="Every phase, in detail" align="center" />
          <RoadmapFallback />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Build with us from day one</h2>
            <p>
              Aegis is non-custodial and moving fast. Connect your wallet and start on the
              foundation that already shipped.
            </p>
            <GoldButton href={APP_URL} size="lg">
              Visit the Platform
            </GoldButton>
          </div>
        </div>
      </section>
    </>
  );
}
