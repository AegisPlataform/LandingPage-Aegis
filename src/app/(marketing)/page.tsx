import { softwareApplicationJsonLd } from "@/lib/jsonld";
import { Hero } from "@/components/home/Hero";
import { NonCustodial } from "@/components/home/NonCustodial";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { TokenomicsTeaser } from "@/components/home/TokenomicsTeaser";
import { HowItWorks } from "@/components/home/HowItWorks";
import { MobileSection } from "@/components/home/MobileSection";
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
      <TokenomicsTeaser />
      <HowItWorks />
      <MobileSection />
      <FinalCTA />
    </>
  );
}
