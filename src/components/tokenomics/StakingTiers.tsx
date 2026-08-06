import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { STAKING_TIERS } from "./tokenomics-data";

/** Premium comparison table of staking tiers; VIP row is highlighted. */
export function StakingTiers() {
  return (
    <RevealOnScroll>
      <div className="tier-table-wrap">
        <table className="compare tier-table">
          <thead>
            <tr>
              <th scope="col">Tier</th>
              <th scope="col">Required AEG</th>
              <th scope="col">Benefits</th>
            </tr>
          </thead>
          <tbody>
            {STAKING_TIERS.map((t) => (
              <tr key={t.name} className={t.highlight ? "tier-row--vip" : ""}>
                <td>
                  <span className="tier-name">{t.name}</span>
                  {t.highlight ? <span className="tier-badge">Top tier</span> : null}
                </td>
                <td className="mono tier-amount">{t.amount}</td>
                <td>
                  {t.benefits.length > 1 ? (
                    <ul className="tier-benefits">
                      {t.benefits.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    t.benefits[0]
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </RevealOnScroll>
  );
}
