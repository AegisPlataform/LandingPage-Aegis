import type { Metadata } from "next";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoldButton } from "@/components/ui/GoldButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import {
  KeyIcon,
  ShieldIcon,
  LockIcon,
  LayersIcon,
  ChartIcon,
  EyeIcon,
  GaugeIcon,
  CheckIcon,
} from "@/components/ui/icons";
import { APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Wallet-first identity, non-custodial by design, KMS-encrypted keys, RLS isolation and an append-only ledger — security you can verify.",
};

export default function SecurityPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Security</span>
          <h1 style={{ marginTop: 16 }}>Security you can verify, not just trust</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Aegis is wallet-first and non-custodial: you sign in with your wallet, Aegis never
            holds your funds, and any exchange key you connect is envelope-encrypted with a
            managed KMS. Every guarantee below maps to how the platform actually works.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Defense in depth"
            title="Seven pillars, from your wallet to the ledger"
            description="Layered controls across identity, custody, key storage, data isolation, accounting, auditability and risk."
            align="center"
          />
          <RevealOnScroll>
            <div className="spec-grid">
              <FeatureCard icon={<KeyIcon />} title="Wallet-first identity">
                Sign-In With Ethereum (SIWE, EIP-4361) across EVM chains and Solana. Link
                several wallets with CAIP-10, add passkeys (WebAuthn), and require a fresh
                wallet signature for sensitive actions. Recovery is a 2-step flow with a
                cooldown. No email, no password, no sign-up.
              </FeatureCard>

              <FeatureCard icon={<ShieldIcon />} title="Non-custodial by design">
                An exchange API key with withdrawal permission is rejected — trade-only or
                nothing. On DEXs you sign every transaction yourself. Aegis never holds, moves,
                or signs for your funds.
              </FeatureCard>

              <FeatureCard icon={<LockIcon />} title="KMS key encryption">
                Exchange API keys are envelope-encrypted with AWS KMS. The secret is never
                returned by the API once stored — it is used only to place the trades you
                authorize.
              </FeatureCard>

              <FeatureCard icon={<LayersIcon />} title="Tenant isolation + RLS">
                Multi-tenant data is separated at the database with PostgreSQL Row-Level
                Security, so isolation is enforced by the engine itself — defense in depth, not
                just application checks.
              </FeatureCard>

              <FeatureCard icon={<ChartIcon />} title="Double-entry ledger">
                Balances are never edited in place. An append-only, double-entry ledger records
                every movement, and balances are derived from immutable sums.
              </FeatureCard>

              <FeatureCard icon={<EyeIcon />} title="Immutable audit trail">
                Actions flow through a transactional outbox and an append-only audit log, so
                what happened stays reconstructable and tamper-evident.
              </FeatureCard>

              <FeatureCard icon={<GaugeIcon />} title="Deterministic risk guardrails">
                Per-symbol and portfolio limits, atomic reservations and a kill switch back
                every strategy. Trading modes progress PAPER, then TESTNET, then REAL — so you
                prove a setup before real capital.
              </FeatureCard>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">The non-custodial invariant</span>
              <h2 style={{ marginTop: 16 }}>Your funds never touch Aegis</h2>
              <p className="lead">
                Non-custodial is not a marketing word here — it is enforced at connection time
                and at execution time.
              </p>
              <ul className="check-list" style={{ marginTop: 24 }}>
                <li className="check-item">
                  <CheckIcon size={20} />
                  <span>
                    On a CEX, a key that can withdraw is rejected. Aegis accepts trade-only keys,
                    so the platform can place orders but can never move money off the exchange.
                  </span>
                </li>
                <li className="check-item">
                  <CheckIcon size={20} />
                  <span>
                    On a DEX, you sign every transaction from your own wallet. Aegis never holds
                    a private key and never signs on your behalf.
                  </span>
                </li>
                <li className="check-item">
                  <CheckIcon size={20} />
                  <span>
                    Stored exchange secrets are envelope-encrypted with KMS and never returned by
                    the API — even to you — after they are saved.
                  </span>
                </li>
                <li className="check-item">
                  <CheckIcon size={20} />
                  <span>
                    Automation ships disabled. Nothing trades until you explicitly opt in, and a
                    kill switch can halt activity at any time.
                  </span>
                </li>
              </ul>
            </div>
            <div className="split__media">
              <div className="card">
                <h3 style={{ marginTop: 0 }}>What a connected key can and cannot do</h3>
                <ul className="check-list" style={{ marginTop: 16 }}>
                  <li className="check-item">
                    <CheckIcon size={20} />
                    <span>Read balances and place the orders you authorize</span>
                  </li>
                  <li className="check-item">
                    <CheckIcon size={20} />
                    <span>Run strategies, backtests and risk checks against your account</span>
                  </li>
                  <li className="check-item">
                    <ShieldIcon size={20} />
                    <span>Withdraw, transfer, or move funds off-exchange — never</span>
                  </li>
                  <li className="check-item">
                    <LockIcon size={20} />
                    <span>Expose your secret through the API — never</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Connect a wallet and stay in control</h2>
            <p>No password, no custody. Sign in with your wallet and keep your keys where they belong.</p>
            <GoldButton href={APP_URL} size="lg">
              Visit the Platform
            </GoldButton>
          </div>
        </div>
      </section>
    </>
  );
}
