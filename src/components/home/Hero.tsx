import { Badge } from "@/components/ui/Badge";
import { GoldButton } from "@/components/ui/GoldButton";
import { CheckIcon } from "@/components/ui/icons";
import { MacBookFrame } from "@/components/device/MacBookFrame";
import { DashboardMock } from "@/components/device/DashboardMock";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { APP_URL } from "@/lib/site";
import { VENUES } from "./exchange-logos";

const TRUST = ["No subscriptions", "Wallet-first", "Non-custodial", "Multi-CEX & DEX"];

export function Hero() {
  return (
    <section className="section hero">
      <span className="hero__glow" aria-hidden="true" />
      <div className="container-wide hero__inner">
        <Badge>Crypto Automation Platform</Badge>
        <h1>
          Automate. Protect. <span className="accent">Maximize.</span>
        </h1>
        <p className="hero__sub">
          The complete platform for traders who want intelligent automation, total control and
          bank-grade security across CEXs and DEXs.
        </p>
        <div className="hero__cta">
          <GoldButton href={APP_URL} size="lg">
            Visit the Platform
          </GoldButton>
          <GoldButton href="#platform" variant="outline" size="lg">
            Preview the dashboard
          </GoldButton>
        </div>

        <ul className="trust-badges">
          {TRUST.map((t) => (
            <li key={t} className="trust-badge">
              <CheckIcon size={16} />
              {t}
            </li>
          ))}
        </ul>

        <div className="hero-exchanges">
          <span className="hero-exchanges__label">Works with the venues and wallets you already use</span>
          <div className="hero-exchanges__row">
            {VENUES.map((v) => (
              <span key={v.name} className="ex-chip">
                {v.mark}
                <span className="ex-chip__name">{v.name}</span>
              </span>
            ))}
            <span className="ex-chip ex-chip--more">+ More</span>
          </div>
        </div>
      </div>

      <div className="hero__device container-wide" id="platform">
        <RevealOnScroll>
          <MacBookFrame>
            <DashboardMock variant="desktop" />
          </MacBookFrame>
        </RevealOnScroll>
      </div>
    </section>
  );
}
