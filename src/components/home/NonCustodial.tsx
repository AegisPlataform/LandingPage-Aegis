import { ShieldEmblem } from "@/components/ui/ShieldEmblem";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ShieldIcon, KeyIcon, LockIcon, EyeIcon } from "@/components/ui/icons";

const POINTS = [
  {
    icon: <ShieldIcon size={20} />,
    title: "Aegis can't move your funds",
    body: "You keep full control of your keys, the entire time.",
  },
  {
    icon: <KeyIcon size={20} />,
    title: "Read & trade-only API keys",
    body: "We execute orders — never withdrawals.",
  },
  {
    icon: <LockIcon size={20} />,
    title: "No custody, no counterparty risk",
    body: "More security and peace of mind while you trade.",
  },
  {
    icon: <EyeIcon size={20} />,
    title: "Real-time transparency & audit",
    body: "Follow everything happening across your accounts.",
  },
];

export function NonCustodial() {
  return (
    <section className="section">
      <div className="container-wide">
        <RevealOnScroll>
          <div className="noncustodial-card">
            <div className="nc-shield">
              <ShieldEmblem />
            </div>

            <div className="nc-heading">
              <span className="pill">Non-custodial</span>
              <h2>
                <span style={{ color: "var(--accent)" }}>Your funds.</span>
                <br />
                Always yours.
              </h2>
              <p>
                Aegis has no access to — and no custody of — your assets. You connect your own API
                keys and keep full control of your capital, the entire time.
              </p>
            </div>

            <div className="nc-bullets">
              {POINTS.map((p) => (
                <div key={p.title} className="nc-bullet">
                  <span className="nc-bullet__icon">{p.icon}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
