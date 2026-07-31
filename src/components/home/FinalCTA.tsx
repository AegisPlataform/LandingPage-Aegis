import { GoldButton } from "@/components/ui/GoldButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { APP_URL } from "@/lib/site";

function Rocket() {
  return (
    <svg width="96" height="106" viewBox="0 0 100 110" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="rk-body" x1="35" y1="8" x2="66" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f3f4f6" />
          <stop offset="1" stopColor="#b7bac0" />
        </linearGradient>
        <linearGradient id="rk-flame" x1="50" y1="70" x2="50" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M42 72 C44 90 50 108 50 108 C50 108 56 90 58 72 Z" fill="url(#rk-flame)" />
      <path d="M38 56 L26 77 L41 70 Z" fill="var(--gold)" />
      <path d="M62 56 L74 77 L59 70 Z" fill="var(--gold)" />
      <path
        d="M50 6 C64 20 68 46 61 72 L39 72 C32 46 36 20 50 6 Z"
        fill="url(#rk-body)"
        stroke="var(--gold-bright)"
        strokeWidth="1"
      />
      <circle cx="50" cy="38" r="9" fill="var(--gold)" />
      <circle cx="50" cy="38" r="5.4" fill="#0a0b0d" opacity="0.5" />
      <path d="M50 12 V70" stroke="#0a0b0d" strokeOpacity="0.12" strokeWidth="1.4" />
    </svg>
  );
}

export function FinalCTA() {
  return (
    <section className="section">
      <div className="container">
        <RevealOnScroll>
          <div className="final-cta">
            <div className="final-cta__rocket">
              <Rocket />
            </div>
            <div className="final-cta__text">
              <h2>
                Ready to elevate your <span style={{ color: "var(--accent)" }}>trading</span>?
              </h2>
              <p>
                Join traders using Aegis to operate with more intelligence, security and freedom.
              </p>
            </div>
            <div className="final-cta__actions">
              <GoldButton href={APP_URL} size="lg">
                Visit the Platform
              </GoldButton>
              <span className="final-cta__note">Start now. No sign-up required.</span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
