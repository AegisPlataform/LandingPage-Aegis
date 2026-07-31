import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const VENUES = [
  { name: "Binance", color: "#F3BA2F", fg: "#0a0b0d" },
  { name: "Bybit", color: "#F7A600", fg: "#0a0b0d" },
  { name: "OKX", color: "#e8e8ea", fg: "#0a0b0d" },
  { name: "Coinbase", color: "#2C5FF6", fg: "#ffffff" },
  { name: "KuCoin", color: "#20C08A", fg: "#0a0b0d" },
  { name: "Uniswap", color: "#FF3C86", fg: "#ffffff" },
  { name: "Jupiter", color: "#8FE388", fg: "#0a0b0d" },
];

export function ExchangeStrip() {
  return (
    <section className="section">
      <div className="container exchange-section">
        <h2>Connected to the leading exchanges and DEXs</h2>
        <RevealOnScroll>
          <div className="exchange-grid">
            {VENUES.map((v) => (
              <span key={v.name} className="exchange-box">
                <span
                  className="exchange-box__mark"
                  style={{ background: v.color, color: v.fg, fontWeight: 700, fontSize: 13 }}
                  aria-hidden="true"
                >
                  {v.name[0]}
                </span>
                <span className="exchange-box__name">{v.name}</span>
              </span>
            ))}
            <span className="exchange-box exchange-box--more">
              <span className="exchange-box__name">+ More</span>
            </span>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
