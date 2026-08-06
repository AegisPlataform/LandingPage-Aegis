import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoldButton } from "@/components/ui/GoldButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { TokenMetricCards } from "@/components/tokenomics/TokenMetricCards";
import { AllocationBars } from "@/components/tokenomics/AllocationBars";
import { TokenUtilities } from "@/components/tokenomics/TokenUtilities";
import { FeeModelFlow } from "@/components/tokenomics/FeeModelFlow";
import { StakingTiers } from "@/components/tokenomics/StakingTiers";
import { TokenLifecycle } from "@/components/tokenomics/TokenLifecycle";
import { Sustainability } from "@/components/tokenomics/Sustainability";
import { TokenDisclaimer } from "@/components/tokenomics/TokenDisclaimer";
import { TOKENOMICS_INTRO } from "@/components/tokenomics/tokenomics-data";
import { APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tokenomics",
  description:
    "AEG is the proposed native utility token for Aegis — used for trading fees, staking discounts, the AI engine, marketplace and premium APIs. Fixed supply, community-first distribution, utility-only by design.",
};

export default function TokenomicsPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">{TOKENOMICS_INTRO.eyebrow}</span>
          <h1 style={{ marginTop: 16 }}>{TOKENOMICS_INTRO.headline}</h1>
          {TOKENOMICS_INTRO.subtitleParagraphs.map((paragraph) => (
            <p key={paragraph} className="lead" style={{ marginInline: "auto" }}>
              {paragraph}
            </p>
          ))}
          <div style={{ marginTop: 20 }}>
            <StatusPill status="dev" label="Proposed — not yet live" />
          </div>
          <div className="page-hero__cta">
            <GoldButton href={APP_URL} size="lg">
              Visit the Platform
            </GoldButton>
            <GoldButton href="/docs/tokenomics/overview" variant="outline" size="lg">
              Read the docs
            </GoldButton>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Supply */}
      <section id="supply" className="section">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Supply"
            align="center"
            title="A fixed, utility-first supply"
            description="One billion AEG, capped and non-inflationary — allocated to keep the ecosystem aligned for the long term."
          />
          <TokenMetricCards />
        </div>
      </section>

      {/* -------------------------------------------------- Distribution */}
      <section id="distribution" className="section section--surface">
        <div className="container">
          <SectionHeading
            eyebrow="Token distribution"
            align="center"
            title="Community-first allocation"
            description="How the fixed supply is allocated across the ecosystem."
          />
          <AllocationBars />
        </div>
      </section>

      {/* -------------------------------------------------- Utilities */}
      <section id="utilities" className="section">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Token utilities"
            align="center"
            title="What AEG is used for"
            description="AEG is the fuel for premium services across the platform."
          />
          <TokenUtilities />
        </div>
      </section>

      {/* -------------------------------------------------- Fee model */}
      <section id="fee-model" className="section section--surface">
        <div className="container">
          <SectionHeading
            eyebrow="Fee model"
            align="center"
            title="How platform fees flow"
            description="Every fee paid in AEG is split between a burn and the treasury."
          />
          <FeeModelFlow />
        </div>
      </section>

      {/* -------------------------------------------------- Staking tiers */}
      <section id="staking" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Staking tiers"
            align="center"
            title="Stake more, pay less"
            description="Staking AEG reduces trading fees and unlocks premium access."
          />
          <StakingTiers />
        </div>
      </section>

      {/* -------------------------------------------------- Lifecycle */}
      <section id="lifecycle" className="section section--surface">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Token lifecycle"
            align="center"
            title="From usage to ecosystem growth"
            description="How activity on the platform circulates through AEG."
          />
          <TokenLifecycle />
        </div>
      </section>

      {/* -------------------------------------------------- Sustainability */}
      <section id="sustainability" className="section">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Long-term sustainability"
            align="center"
            title="Built to last"
            description="Design choices that keep AEG grounded in real platform utility."
          />
          <Sustainability />
        </div>
      </section>

      {/* -------------------------------------------------- Disclaimer + CTA */}
      <section className="section section--tight">
        <div className="container">
          <TokenDisclaimer />
          <div className="cta-band" style={{ marginTop: 48 }}>
            <h2>Explore the Aegis platform</h2>
            <p>
              Connect a wallet and start in paper mode — no email, no password,
              no custody of your funds.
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
