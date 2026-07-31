import { AegisLogo } from "@/components/ui/AegisLogo";
import { HeroChart } from "./HeroChart";

const NAV = [
  "Dashboard",
  "Portfolio",
  "Strategies",
  "Robots",
  "Orders",
  "Connections",
  "Reports",
  "Alerts",
  "Settings",
];

const STATS = [
  { label: "Total Equity", value: "$128,430.75", delta: "+8.42% (24h)", dir: "up" },
  { label: "PnL 24h", value: "+$2,114.09", delta: "+4.34%", dir: "up" },
  { label: "Volume 24h", value: "$58.3K", delta: "1,204 trades", dir: "muted" },
  { label: "Aegis Fee", value: "0.50%", delta: "on-ramp only", dir: "muted" },
] as const;

const STRATEGIES = [
  { tag: "TF", name: "Trend Following", venue: "Binance · Spot", pnl: "+12.4%", state: "run" },
  { tag: "MO", name: "Momentum", venue: "Binance · Spot", pnl: "+8.1%", state: "run" },
  { tag: "MR", name: "Mean Reversion", venue: "Binance · Spot", pnl: "+3.6%", state: "pause" },
] as const;

const ACTIVITY = [
  { tag: "F", name: "Order filled", meta: "BTC/USDT · market buy", time: "5m ago" },
  { tag: "S", name: "Strategy started", meta: "Trend Following", time: "12m ago" },
  { tag: "R", name: "Risk check passed", meta: "ETH/USDT signal", time: "18m ago" },
] as const;

function DesktopMock() {
  return (
    <div className="mock mock--desktop">
      <div className="mock-canvas">
        <div className="mock-dash">
          <aside className="mock-sidebar">
            <div className="mock-brand">
              <AegisLogo size={18} />
              AEGIS
            </div>
            {NAV.map((item, i) => (
              <div key={item} className={`mock-nav-item ${i === 0 ? "active" : ""}`}>
                <span className="dot" />
                {item}
              </div>
            ))}
          </aside>

          <div className="mock-main">
            <div className="mock-topbar">
              <h4>Overview</h4>
              <div className="mock-topbar__right">
                <span className="mock-chip">PAPER</span>
                <span className="mock-addr">0x84…c9</span>
              </div>
            </div>

            <div className="mock-content">
              <div className="mock-stats">
                {STATS.map((s) => (
                  <div key={s.label} className="mock-stat">
                    <div className="label">{s.label}</div>
                    <div className="value">{s.value}</div>
                    <div className={`delta ${s.dir === "up" ? "up" : ""}`}>{s.delta}</div>
                  </div>
                ))}
              </div>

              <div className="mock-chart">
                <div className="mock-chart__head">
                  <h5>Performance</h5>
                  <div className="mock-tabs">
                    {["1D", "1W", "1M", "1Y", "All"].map((t, i) => (
                      <span key={t} className={`mock-tab ${i === 2 ? "active" : ""}`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <HeroChart height={150} />
              </div>

              <div className="mock-panels">
                <div className="mock-panel">
                  <h5>
                    Active Strategies <span>View all</span>
                  </h5>
                  {STRATEGIES.map((s) => (
                    <div key={s.name} className="mock-row">
                      <div className="mock-row__l">
                        <span className="mock-row__badge">{s.tag}</span>
                        <div>
                          <div className="mock-row__name">{s.name}</div>
                          <div className="mock-row__meta">{s.venue}</div>
                        </div>
                      </div>
                      <div className="mock-row__r">
                        <div className="mock-num up">{s.pnl}</div>
                        <span className={`mock-tag ${s.state === "run" ? "mock-tag--run" : "mock-tag--pause"}`}>
                          {s.state === "run" ? "Running" : "Paused"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mock-panel">
                  <h5>
                    Recent Activity <span>View all</span>
                  </h5>
                  {ACTIVITY.map((a) => (
                    <div key={a.name} className="mock-row">
                      <div className="mock-row__l">
                        <span className="mock-row__badge">{a.tag}</span>
                        <div>
                          <div className="mock-row__name">{a.name}</div>
                          <div className="mock-row__meta">{a.meta}</div>
                        </div>
                      </div>
                      <div className="mock-row__meta">{a.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="mock mock--phone">
      <div className="mock-canvas">
        <div className="mock-phone">
          <div className="mock-phone__top">
            <span className="t">Overview</span>
            <span className="mock-chip">PAPER</span>
          </div>

          <div className="mock-phone__equity">
            <div className="label">Total Equity</div>
            <div className="value">$128,430.75</div>
            <div className="delta up">+8.42% today</div>
          </div>

          <div className="mock-phone__chart">
            <HeroChart height={120} />
          </div>

          <div className="mock-phone__list">
            {STRATEGIES.map((s) => (
              <div key={s.name} className="mock-row">
                <div className="mock-row__l">
                  <span className="mock-row__badge">{s.tag}</span>
                  <div>
                    <div className="mock-row__name">{s.name}</div>
                    <div className="mock-row__meta">{s.venue}</div>
                  </div>
                </div>
                <div className="mock-num up">{s.pnl}</div>
              </div>
            ))}
          </div>

          <div className="mock-phone__tabbar">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`mock-phone__tab ${i === 0 ? "active" : ""}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DashboardMock({ variant = "desktop" }: { variant?: "desktop" | "phone" }) {
  return variant === "phone" ? <PhoneMock /> : <DesktopMock />;
}
