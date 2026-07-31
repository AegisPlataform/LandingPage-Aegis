import type { Metadata } from "next";
import { GoldButton } from "@/components/ui/GoldButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { CheckIcon } from "@/components/ui/icons";
import { APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "No subscription and no monthly fee. Pay per operation — the only Aegis fee is 0.50% on the fiat on-ramp.",
};

export default function PricingPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Pricing</span>
          <h1 style={{ marginTop: 16 }}>No subscription. Pay per operation.</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            There is no monthly fee and no plan to choose. Trading carries no Aegis
            markup — you pay only the exchange&apos;s own fee. The single Aegis fee is
            0.50% when you buy crypto through the fiat on-ramp.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pricing-grid">
            <RevealOnScroll>
              <div className="price-card">
                <h3>Trading</h3>
                <div className="price-card__price">
                  $0 <small>Aegis markup</small>
                </div>
                <ul className="price-features">
                  <li>
                    <CheckIcon size={16} /> Pay only the exchange&apos;s own trading fee
                  </li>
                  <li>
                    <CheckIcon size={16} /> All 5 built-in strategies included
                  </li>
                  <li>
                    <CheckIcon size={16} /> Unlimited backtests and optimization
                  </li>
                  <li>
                    <CheckIcon size={16} /> PAPER and TESTNET modes are free
                  </li>
                </ul>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={80}>
              <div className="price-card price-card--featured">
                <h3>Fiat on-ramp</h3>
                <div className="price-card__price">
                  0.50% <small>per on-ramp</small>
                </div>
                <ul className="price-features">
                  <li>
                    <CheckIcon size={16} /> Buy crypto with PIX / SEPA / Card via Transak
                    (Beta)
                  </li>
                  <li>
                    <CheckIcon size={16} /> Transparent fee shown before you confirm
                  </li>
                  <li>
                    <CheckIcon size={16} /> No hidden spreads added by Aegis
                  </li>
                  <li>
                    <CheckIcon size={16} /> The only fee Aegis ever charges
                  </li>
                </ul>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={160}>
              <div className="price-card">
                <h3>Everything else</h3>
                <div className="price-card__price">Included</div>
                <ul className="price-features">
                  <li>
                    <CheckIcon size={16} /> Deterministic risk engine and limits
                  </li>
                  <li>
                    <CheckIcon size={16} /> Immutable audit trail
                  </li>
                  <li>
                    <CheckIcon size={16} /> Telegram alerts and queries
                  </li>
                  <li>
                    <CheckIcon size={16} /> Wallet-first, non-custodial security
                  </li>
                </ul>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container-narrow">
          <span className="eyebrow">How it compares</span>
          <h2 style={{ marginTop: 12, marginBottom: 24 }}>
            Aegis vs. typical subscription bots
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table className="compare">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Aegis</th>
                  <th>Subscription bots</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Monthly fee</td>
                  <td>$0</td>
                  <td>$30&ndash;$100</td>
                </tr>
                <tr>
                  <td>Custody</td>
                  <td>Non-custodial</td>
                  <td>Often custodial</td>
                </tr>
                <tr>
                  <td>Trading markup</td>
                  <td>None</td>
                  <td>Varies</td>
                </tr>
                <tr>
                  <td>On-ramp fee</td>
                  <td>0.50%, shown upfront</td>
                  <td>Often bundled spreads</td>
                </tr>
                <tr>
                  <td>Lock-in</td>
                  <td>None</td>
                  <td>Annual plans</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <span className="eyebrow">Pricing FAQ</span>
          <h2 style={{ marginTop: 12, marginBottom: 24 }}>Straight answers</h2>
          <div className="faq">
            <details className="faq-item">
              <summary>Is there really no monthly fee?</summary>
              <p>
                Yes. Aegis has no subscription and no monthly fee. You pay per
                operation instead of paying for a plan, so there is nothing to cancel
                and no tier to pick. Strategies and backtesting are included at no
                extra cost.
              </p>
            </details>
            <details className="faq-item">
              <summary>What exactly is the 0.50% fee?</summary>
              <p>
                It applies only when you buy crypto through the fiat on-ramp
                (PIX, SEPA or Card via Transak, currently in Beta). The fee is 0.50%
                of the on-ramp amount and is shown to you before you confirm the
                purchase. It is the only fee Aegis charges.
              </p>
            </details>
            <details className="faq-item">
              <summary>Do you take a cut of my trades?</summary>
              <p>
                No. Trading carries no Aegis markup. When an order executes on a
                connected exchange you pay only that exchange&apos;s own trading fee —
                Aegis adds nothing on top. On DEXs you sign every transaction
                yourself, and Aegis never holds or moves your funds.
              </p>
            </details>
            <details className="faq-item">
              <summary>What does PAPER mode cost?</summary>
              <p>
                Nothing. PAPER mode runs against a simulated $10,000 account so you
                can test strategies with zero risk and zero cost. TESTNET is free as
                well. The recommended progression is PAPER, then TESTNET, then REAL.
              </p>
            </details>
            <details className="faq-item">
              <summary>Are there hidden tiers or add-ons?</summary>
              <p>
                No. There are no levels, seats or premium tiers. The risk engine,
                audit trail, Telegram alerts and wallet-first security are all
                included. The only price you will ever see from Aegis is the 0.50%
                on-ramp fee.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Start without paying a cent</h2>
            <p>
              Connect a wallet, run your first strategy in PAPER mode, and only pay
              when you choose to buy through the on-ramp.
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
