import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { StatusPill } from "@/components/ui/StatusPill";
import { UTILITIES } from "./tokenomics-data";

/** Six utility cards. Governance is flagged "Coming Later". */
export function TokenUtilities() {
  return (
    <div className="spec-grid">
      {UTILITIES.map((u, i) => {
        const Icon = u.icon;
        return (
          <RevealOnScroll key={u.title} delay={(i % 3) * 90}>
            <div className="card card--hover feature-card util-card">
              <span className="feature-card__icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <div className="util-card__head">
                <h3>{u.title}</h3>
                {u.status ? <StatusPill status="soon" label={u.status} /> : null}
              </div>
              {u.body ? <p>{u.body}</p> : null}
              {u.points ? (
                <ul className="util-card__points">
                  {u.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
