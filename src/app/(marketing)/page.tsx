import { softwareApplicationJsonLd } from "@/lib/jsonld";
import { Hero } from "@/components/home/Hero";
import { NonCustodial } from "@/components/home/NonCustodial";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { MobileSection } from "@/components/home/MobileSection";
import { ExchangeStrip } from "@/components/home/ExchangeStrip";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationJsonLd) }}
      />
      <Hero />
      <NonCustodial />
      <FeatureGrid />
      <HowItWorks />
      <MobileSection />
      <ExchangeStrip />
      <FinalCTA />
    </>
  );
}
