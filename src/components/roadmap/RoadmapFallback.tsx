import { StatusPill } from "@/components/ui/StatusPill";
import { PHASES, STATUS_PILL, STATUS_LABEL } from "./roadmap-data";

/**
 * Always-rendered 2D timeline. Carries the full roadmap text for SEO, no-JS,
 * reduced-motion and small screens. The 3D scene is layered on top as an
 * optional enhancement.
 */
export function RoadmapFallback() {
  return (
    <div className="timeline">
      {PHASES.map((p) => (
        <div key={p.id} className="timeline-item">
          <h3>
            {p.phase}: {p.name}
            <StatusPill status={STATUS_PILL[p.status]} label={STATUS_LABEL[p.status]} />
          </h3>
          <ul>
            {p.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
