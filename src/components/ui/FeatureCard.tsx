import type { ReactNode } from "react";

type Props = {
  icon?: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
};

export function FeatureCard({ icon, title, children, className }: Props) {
  return (
    <div className={`card card--hover feature-card ${className ?? ""}`.trim()}>
      {icon ? (
        <span className="feature-card__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
