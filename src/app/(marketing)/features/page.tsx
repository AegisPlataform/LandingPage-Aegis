import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { GoldButton } from "@/components/ui/GoldButton";
import { StatusPill } from "@/components/ui/StatusPill";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import {
  BotIcon,
  ChartIcon,
  GaugeIcon,
  NewsIcon,
  BellIcon,
  LayersIcon,
  CheckIcon,
  RefreshIcon,
  ShieldIcon,
} from "@/components/ui/icons";
import { APP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Five built-in strategies, a deterministic risk engine, real backtesting, live news signals and a Telegram bot — all non-custodial and wallet-first.",
};

const headingStyle = { display: "flex", alignItems: "center", gap: 12 } as const;

export default function FeaturesPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Features</span>
          <h1 style={{ marginTop: 16 }}>Everything you need to automate trading</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Strategies from a dedicated quant engine, deterministic risk controls,
            honest backtesting and live signals — wired to your exchange keys and
            wallets without ever taking custody of your funds.
          </p>
          <div className="page-hero__cta">
            <GoldButton href={APP_URL} size="lg">
              Visit the Platform
            </GoldButton>
            <GoldButton href="/security" variant="outline" size="lg">
              How we stay non-custodial
            </GoldButton>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Automation */}
      <section id="automation" className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Automation"
            align="center"
            title={
              <span style={{ ...headingStyle, justifyContent: "center" }}>
                <BotIcon size={26} />
                Five built-in strategies
              </span>
            }
            description="Each strategy runs on the quant engine with an ATR(14, 2x) stop and a 2:1 reward-to-risk target, adapting to detected market regimes. Automation starts disabled — you opt in per account."
          />
          <div className="chips" style={{ justifyContent: "center" }}>
            <span className="chip">ATR(14, 2x) stop</span>
            <span className="chip">2:1 reward-to-risk</span>
            <span className="chip">Market-regime detection</span>
            <span className="chip">Starts disabled</span>
          </div>
          <RevealOnScroll>
            <div className="spec-grid">
              <FeatureCard icon={<ChartIcon />} title="Momentum">
                Rides sustained directional pressure, entering as momentum builds
                and exiting when the move stalls.
              </FeatureCard>
              <FeatureCard icon={<ChartIcon />} title="Breakout">
                Trades decisive moves through key levels, confirming range breaks
                before committing to a position.
              </FeatureCard>
              <FeatureCard icon={<ChartIcon />} title="Trend Following">
                Aligns entries with the prevailing trend and holds while regime
                detection reads trending-up or trending-down.
              </FeatureCard>
              <FeatureCard icon={<RefreshIcon />} title="Mean Reversion">
                Fades stretched moves back toward fair value, favouring ranging
                conditions over strong trends.
              </FeatureCard>
              <FeatureCard icon={<LayersIcon />} title="Ensemble">
                Combines the other four through a weighted vote, blending signals
                instead of relying on any single model.
              </FeatureCard>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* -------------------------------------------------- Backtesting */}
      <section id="backtesting" className="section section--surface">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Backtesting &amp; optimization</span>
              <h2 style={headingStyle}>
                <RefreshIcon size={26} />
                Test before you trade
              </h2>
              <p>
                Every strategy runs against a real backtesting engine, not a
                toy simulation. Progress streams live over SSE so you watch a run
                unfold, and parameter optimization sweeps configurations to find
                the settings that held up on your data.
              </p>
              <div className="check-list">
                <span className="check-item">
                  <CheckIcon size={18} /> Streaming (SSE) progress on every run
                </span>
                <span className="check-item">
                  <CheckIcon size={18} /> Parameter optimization across configurations
                </span>
                <span className="check-item">
                  <CheckIcon size={18} /> Results feed directly into paper trading
                </span>
              </div>
            </div>
            <div className="split__media">
              <div className="card" style={{ width: "100%" }}>
                <h3 style={{ marginBottom: 8 }}>Report metrics</h3>
                <p style={{ marginBottom: 20 }}>
                  Each backtest reports the numbers that actually matter for
                  risk-adjusted performance.
                </p>
                <div className="chips" style={{ marginTop: 0 }}>
                  <span className="chip">PnL</span>
                  <span className="chip">Max drawdown</span>
                  <span className="chip">Win rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Risk */}
      <section id="risk" className="section">
        <div className="container">
          <div className="split split--reverse">
            <div>
              <span className="eyebrow">Risk engine</span>
              <h2 style={headingStyle}>
                <GaugeIcon size={26} />
                Deterministic risk controls
              </h2>
              <p>
                A deterministic risk engine sits between every signal and your
                exchange. Per-symbol and portfolio limits are enforced with
                atomic reservations, and a kill switch can halt all automation
                instantly. Move up through trading modes at your own pace —
                the recommended progression is PAPER, then TESTNET, then REAL.
              </p>
              <div className="chips">
                <span className="chip">PAPER</span>
                <span className="chip">TESTNET</span>
                <span className="chip">REAL</span>
              </div>
              <p style={{ marginTop: 18, fontSize: "14.5px" }}>
                PAPER runs on a simulated $10,000 account. REAL trading is a
                deploy-time decision, never a public toggle.
              </p>
            </div>
            <div className="split__media">
              <div className="card" style={{ width: "100%" }}>
                <h3 style={{ marginBottom: 16 }}>Guardrails</h3>
                <div className="check-list" style={{ marginTop: 0 }}>
                  <span className="check-item">
                    <ShieldIcon size={18} /> Per-symbol limits
                  </span>
                  <span className="check-item">
                    <ShieldIcon size={18} /> Portfolio limits
                  </span>
                  <span className="check-item">
                    <ShieldIcon size={18} /> Atomic reservations
                  </span>
                  <span className="check-item">
                    <ShieldIcon size={18} /> Kill switch
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Analytics */}
      <section id="analytics" className="section section--surface">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Analytics</span>
              <h2 style={headingStyle}>
                <ChartIcon size={26} />
                Ten indicators, professional charts
              </h2>
              <p>
                Indicators are computed by a dedicated quant engine, not in your
                browser, so charts stay fast and signals stay consistent. Ten
                indicators feed the strategies and your live view.
              </p>
              <div className="chips">
                <span className="chip">ADX</span>
                <span className="chip">ATR</span>
                <span className="chip">Bollinger Bands</span>
                <span className="chip">EMA</span>
                <span className="chip">MACD</span>
                <span className="chip">Momentum</span>
                <span className="chip">RSI</span>
                <span className="chip">SMA</span>
                <span className="chip">Volume</span>
                <span className="chip">VWAP</span>
              </div>
            </div>
            <div className="split__media">
              <div className="card" style={{ width: "100%" }}>
                <h3 style={{ marginBottom: 8 }}>Order types</h3>
                <p style={{ marginBottom: 20 }}>
                  Orders carry their entry, stop and target so risk rules travel
                  with the position.
                </p>
                <div className="chips" style={{ marginTop: 0 }}>
                  <span className="chip">MARKET</span>
                  <span className="chip">LIMIT</span>
                  <span className="chip">STOP_MARKET</span>
                  <span className="chip">STOP_LIMIT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- News */}
      <section id="news" className="section">
        <div className="container">
          <div className="split split--reverse">
            <div>
              <span className="eyebrow">News signals</span>
              <h2 style={headingStyle}>
                <NewsIcon size={26} />
                News that can tighten your risk
              </h2>
              <p>
                A live news feed from APITube is scored with deterministic
                classification — rules, not an LLM — so the same headline always
                maps to the same outcome. When you opt in, high-impact news can
                escalate risk to CLOSE_ONLY, blocking new entries while you exit
                on your terms.
              </p>
              <div className="check-list">
                <span className="check-item">
                  <CheckIcon size={18} /> APITube news feed
                </span>
                <span className="check-item">
                  <CheckIcon size={18} /> Deterministic classification (no LLM)
                </span>
                <span className="check-item">
                  <CheckIcon size={18} /> Optional CLOSE_ONLY escalation — off by default
                </span>
              </div>
            </div>
            <div className="split__media">
              <div className="card" style={{ width: "100%" }}>
                <h3 style={{ marginBottom: 8 }}>Same input, same call</h3>
                <p>
                  Deterministic scoring means every classification is auditable
                  and reproducible. Nothing about your risk posture changes on a
                  model&apos;s whim.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Telegram */}
      <section id="telegram" className="section section--surface">
        <div className="container">
          <div className="split">
            <div>
              <span className="eyebrow">Telegram</span>
              <h2 style={headingStyle}>
                <BellIcon size={26} />
                Stay in the loop from Telegram
              </h2>
              <p>
                The Telegram bot pushes notifications and answers queries about
                your account, so you can check in without opening the dashboard.
                Admin actions always require an explicit confirmation before they
                run.
              </p>
              <div className="chips">
                <span className="chip">Positions</span>
                <span className="chip">Orders</span>
                <span className="chip">PnL</span>
                <span className="chip">Risk</span>
              </div>
            </div>
            <div className="split__media">
              <div className="card" style={{ width: "100%" }}>
                <h3 style={{ marginBottom: 16 }}>What the bot does</h3>
                <div className="check-list" style={{ marginTop: 0 }}>
                  <span className="check-item">
                    <BellIcon size={18} /> Real-time notifications
                  </span>
                  <span className="check-item">
                    <CheckIcon size={18} /> On-demand account queries
                  </span>
                  <span className="check-item">
                    <ShieldIcon size={18} /> Admin actions need confirmation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- ML */}
      <section id="ml" className="section">
        <div className="container">
          <div className="split split--reverse">
            <div>
              <span className="eyebrow">Machine learning</span>
              <h2 style={headingStyle}>
                <LayersIcon size={26} />
                ONNX model pipeline
              </h2>
              <div style={{ margin: "4px 0 18px" }}>
                <StatusPill status="dev" />
              </div>
              <p>
                A Python training pipeline (LightGBM / XGBoost) exports models to
                ONNX for fast, portable inference on the quant engine. On-chart
                and live inference are in development — the models are not yet
                wired to live trading signals.
              </p>
              <div className="check-list">
                <span className="check-item">
                  <CheckIcon size={18} /> Python training pipeline (LightGBM / XGBoost)
                </span>
                <span className="check-item">
                  <CheckIcon size={18} /> Models exported to ONNX
                </span>
                <span className="check-item">
                  <CheckIcon size={18} /> Live inference: in development
                </span>
              </div>
            </div>
            <div className="split__media">
              <div className="card" style={{ width: "100%" }}>
                <h3 style={{ marginBottom: 8 }}>Built to ship carefully</h3>
                <p>
                  We keep ML out of your live signals until it is validated. When
                  inference goes live, it will run through the same deterministic
                  risk engine as everything else.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Automate on your terms</h2>
            <p>
              Connect a wallet, link your trade-only exchange keys and start in
              paper mode. No email, no password, no custody of your funds.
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
