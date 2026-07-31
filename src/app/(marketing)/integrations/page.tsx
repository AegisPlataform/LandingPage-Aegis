import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusPill } from "@/components/ui/StatusPill";
import { GoldButton } from "@/components/ui/GoldButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Connect Binance, DEX routers, fiat on-ramps and wallets to Aegis — with honest, up-to-date status for every integration.",
};

export default function IntegrationsPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Integrations</span>
          <h1 style={{ marginTop: 16 }}>Connect your exchanges and wallets</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Aegis stays non-custodial across every connection. Here is exactly
            what is live today and what is still on the way — no roadmap dressed
            up as a feature.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Exchanges"
            title="Centralized exchanges (CEX)"
            description="API keys are envelope-encrypted with AWS KMS, and any key with withdrawals enabled is rejected — trade-only access, always."
          />
          <div className="integration-grid">
            <RevealOnScroll className="integration-card">
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#F3BA2F" }}
                    aria-hidden="true"
                  />
                  Binance
                </span>
                <StatusPill status="live" />
              </div>
              <p>
                Spot trading, live market data over WebSocket + REST, and
                trade-only API keys. Fully wired into the risk and order engine.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="integration-card" delay={80}>
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#F7A600" }}
                    aria-hidden="true"
                  />
                  Bybit
                </span>
                <StatusPill status="soon" />
              </div>
              <p>
                Trade-only connector on the same non-custodial model as Binance.
                Coming soon.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="integration-card" delay={160}>
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#e8e8ea" }}
                    aria-hidden="true"
                  />
                  OKX
                </span>
                <StatusPill status="soon" />
              </div>
              <p>
                Another CEX venue on the roadmap, held to the same
                withdrawals-disabled requirement. Coming soon.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="DEX aggregation"
            title="On-chain routing"
            description="On decentralized venues you sign every transaction yourself — Aegis never signs and never holds funds."
          />
          <div className="integration-grid">
            <RevealOnScroll className="integration-card">
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#5D5FEF" }}
                    aria-hidden="true"
                  />
                  LiFi / 0x router
                </span>
                <StatusPill status="dev" />
              </div>
              <p>
                Aggregated DEX swap routing across EVM chains and Solana, with
                the user signing each transaction. In development.
              </p>
              <div className="chips" style={{ marginTop: 16 }}>
                <span className="chip">Ethereum</span>
                <span className="chip">Arbitrum</span>
                <span className="chip">Base</span>
                <span className="chip">Optimism</span>
                <span className="chip">Polygon</span>
                <span className="chip">BSC</span>
                <span className="chip">Solana</span>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Fiat on-ramp"
            title="Move cash to crypto"
            description="The only Aegis fee lives here: a flat 0.50% on the on-ramp. Trading itself carries no Aegis markup."
          />
          <div className="integration-grid">
            <RevealOnScroll className="integration-card">
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#0052FF" }}
                    aria-hidden="true"
                  />
                  Transak (PIX, SEPA, Card)
                </span>
                <StatusPill status="beta" />
              </div>
              <p>
                Fund your wallet with PIX, SEPA transfer or card via Transak.
                Currently in beta.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Wallets"
            title="Sign in with your wallet"
            description="Aegis is wallet-first: Sign-In With Ethereum (SIWE), CAIP-10 multi-wallet linking and passkeys — no email, no password, no sign-up."
          />
          <div className="integration-grid">
            <RevealOnScroll className="integration-card">
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#E2761B" }}
                    aria-hidden="true"
                  />
                  MetaMask
                </span>
                <StatusPill status="live" />
              </div>
              <p>
                Connect and authenticate with a signed SIWE message. Your keys
                stay in your wallet.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="integration-card" delay={80}>
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#2C5FF6" }}
                    aria-hidden="true"
                  />
                  WalletConnect / Reown
                </span>
                <StatusPill status="live" />
              </div>
              <p>
                Pair hundreds of mobile and hardware wallets over the
                WalletConnect (Reown) protocol.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="integration-card" delay={160}>
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#6A6FF5" }}
                    aria-hidden="true"
                  />
                  Privy embedded wallet
                </span>
                <StatusPill status="live" />
              </div>
              <p>
                Optional social login with an embedded wallet via Privy, for
                users who want an easier on-ramp into self-custody.
              </p>
            </RevealOnScroll>

            <RevealOnScroll className="integration-card" delay={240}>
              <div className="integration-card__head">
                <span className="integration-card__name">
                  <span
                    className="brand-dot"
                    style={{ background: "#34C759" }}
                    aria-hidden="true"
                  />
                  Passkeys
                </span>
                <StatusPill status="live" />
              </div>
              <p>
                WebAuthn passkeys for recovery and step-up — a fresh signature
                gates every sensitive action.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to connect an exchange?</h2>
            <p>
              Follow the guided walkthrough to link a trade-only API key in
              minutes.
            </p>
            <GoldButton href="/docs/getting-started/link-exchange" size="lg">
              Link an exchange
            </GoldButton>
          </div>
        </div>
      </section>
    </>
  );
}
