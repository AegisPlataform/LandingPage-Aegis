import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { WalletIcon, KeyIcon, GaugeIcon, EyeIcon } from "@/components/ui/icons";

const STEPS = [
  {
    icon: <WalletIcon />,
    title: "Connect your wallet",
    body: "Sign in with your wallet (SIWE). No email, no password, no sign-up — your wallet is your identity.",
  },
  {
    icon: <KeyIcon />,
    title: "Link your exchange",
    body: "Add a read + trade-only API key. Withdrawals are blocked by design, and keys are sealed with KMS envelope encryption.",
  },
  {
    icon: <GaugeIcon />,
    title: "Set a strategy & limits",
    body: "Pick a built-in strategy and set risk limits per symbol and portfolio. Automation starts off — you opt in when ready.",
  },
  {
    icon: <EyeIcon />,
    title: "Monitor everything live",
    body: "Follow fills, PnL and risk in real time from the dashboard or Telegram, backed by an immutable audit trail.",
  },
];

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="How it works"
          title="From wallet to automated trading in four steps"
          description="Aegis executes on your behalf without ever taking custody of your funds. You stay in control at every step."
          align="center"
        />
        <div className="steps">
          {STEPS.map((s, i) => (
            <RevealOnScroll key={s.title} delay={i * 90}>
              <div className="step">
                <div className="step__num">{i + 1}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
