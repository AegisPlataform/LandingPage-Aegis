import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { GoldButton } from "@/components/ui/GoldButton";
import {
  ShieldIcon,
  GaugeIcon,
  EyeIcon,
  WalletIcon,
  BoltIcon,
  ChartIcon,
  LayersIcon,
  LinkIcon,
} from "@/components/ui/icons";
import { APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Aegis automates crypto trading without ever taking custody — deterministic, auditable and wallet-first by design.",
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">About</span>
          <h1 style={{ marginTop: 16 }}>Built for traders who value control</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Aegis brings automation to crypto trading without asking you to hand
            over your funds. Your wallet is your identity, your keys stay yours,
            and every action is deterministic and auditable.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <p className="lead">
            Most trading tools force a trade-off: give up custody and control to
            get automation. We do not accept that trade-off. Aegis never holds
            your funds — it connects to your exchange with trade-only,
            withdrawal-disabled API keys, or lets you sign every transaction
            yourself on a DEX. Strategies run on a deterministic quant engine
            with explicit risk limits, not opaque black boxes, and automation
            always starts disabled until you opt in. Our goal is simple: the
            leverage of automated execution with the safety of self-custody.
          </p>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionHeading
            eyebrow="What we stand for"
            title="Principles that shape every decision"
            description="Four commitments guide how Aegis is engineered."
          />
          <div className="info-grid">
            <div className="principle">
              <h3>
                <ShieldIcon size={20} /> Non-custodial
              </h3>
              <p>
                Aegis never holds your funds. Exchange keys are rejected unless
                withdrawals are disabled, and on DEXs you sign every
                transaction yourself. The API never returns your secret.
              </p>
            </div>
            <div className="principle">
              <h3>
                <GaugeIcon size={20} /> Deterministic
              </h3>
              <p>
                Signals and risk decisions follow explicit rules, not black
                boxes. Every strategy uses defined stops and targets, and the
                risk engine behaves the same way every time.
              </p>
            </div>
            <div className="principle">
              <h3>
                <EyeIcon size={20} /> Auditable
              </h3>
              <p>
                A double-entry ledger and an immutable audit trail record every
                move. Balances are derived from append-only sums, so you can
                always trace exactly what happened and why.
              </p>
            </div>
            <div className="principle">
              <h3>
                <WalletIcon size={20} /> Wallet-first
              </h3>
              <p>
                Your wallet is your identity. Sign in with Ethereum — no email,
                no password, no sign-up. Link several wallets and recover your
                account from any verified one.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Architecture"
            title="Purpose-built services, each for one job"
            description="Aegis is a set of focused services, each using the right language for the task."
          />
          <div className="spec-grid">
            <FeatureCard icon={<BoltIcon />} title="Trading Core (Go)">
              The execution and orchestration layer, written in Go with Fiber,
              PostgreSQL, NATS JetStream and Redis. It owns orders, the ledger,
              the risk engine and the audit trail.
            </FeatureCard>
            <FeatureCard icon={<ChartIcon />} title="Quant Engine (Rust)">
              A dedicated Rust service exposed over gRPC. It computes the ten
              technical indicators, runs the five built-in strategies and hosts
              ONNX-model inference.
            </FeatureCard>
            <FeatureCard icon={<LayersIcon />} title="Training Pipeline (Python)">
              A Python pipeline that trains models with LightGBM and XGBoost and
              exports them to ONNX for the Quant Engine. Live on-chart inference
              is in development.
            </FeatureCard>
            <FeatureCard icon={<LinkIcon />} title="Dashboard (Next.js)">
              The interface you use, built with Next.js and React. It talks to
              the backend for wallet auth, strategies, backtests, orders and
              real-time updates.
            </FeatureCard>
          </div>
          <p className="lead" style={{ marginTop: 24 }}>
            These services communicate over gRPC and NATS JetStream, keeping
            execution, quant analysis and model training cleanly separated.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Control and automation, together</h2>
            <p>Connect your wallet and start in paper mode — no funds at risk.</p>
            <GoldButton href={APP_URL} size="lg">
              Visit the Platform
            </GoldButton>
          </div>
        </div>
      </section>
    </>
  );
}
