export type Status = "live" | "soon" | "beta" | "dev";

const LABELS: Record<Status, string> = {
  live: "Live",
  soon: "Coming soon",
  beta: "Beta",
  dev: "In development",
};

/** Honest integration/roadmap status marker. */
export function StatusPill({ status, label }: { status: Status; label?: string }) {
  return <span className={`status status--${status}`}>{label ?? LABELS[status]}</span>;
}
