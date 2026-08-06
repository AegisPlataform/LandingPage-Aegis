import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { GoldButton } from "@/components/ui/GoldButton";
import { TokenMetricCards } from "@/components/tokenomics/TokenMetricCards";
import { TOKENOMICS_INTRO } from "@/components/tokenomics/tokenomics-data";

/**
 * Compact tokenomics teaser on the home page (after Platform Features).
 * Reuses the supply metric cards and links to the full /tokenomics page.
 */
export function TokenomicsTeaser() {
  return (
    <section className="section" id="tokenomics">
      <div className="container-wide">
        <SectionHeading
          eyebrow={TOKENOMICS_INTRO.eyebrow}
          title={TOKENOMICS_INTRO.headline}
          description={TOKENOMICS_INTRO.subtitleParagraphs.join(" ")}
          align="center"
        />
        <TokenMetricCards />
        <RevealOnScroll className="tokenomics-teaser__cta">
          <GoldButton href="/tokenomics" size="lg">
            Explore tokenomics
          </GoldButton>
        </RevealOnScroll>
      </div>
    </section>
  );
}
