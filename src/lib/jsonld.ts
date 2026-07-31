import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, SOCIAL_LINKS } from "./site";

/** Organization schema — injected once in the root layout. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  description: SITE_DESCRIPTION,
  sameAs: SOCIAL_LINKS.map((s) => s.href),
};

/** SoftwareApplication schema — injected on the home page. */
export const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description:
      "No subscription. Pay per operation — 0.50% on fiat on-ramp, no trading markup.",
  },
};
