import Link from "next/link";
import type { ReactNode } from "react";
import { FOOTER_COLUMNS, SOCIAL_LINKS } from "@/lib/site";
import { AegisLogo } from "@/components/ui/AegisLogo";

const SOCIAL_ICONS: Record<string, ReactNode> = {
  x: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.51 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.83L1.23 2.25H8.06l4.71 6.23 5.47-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z" />
    </svg>
  ),
  telegram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.6 18.9 19.2c-.23 1.02-.83 1.27-1.68.79l-4.64-3.42-2.24 2.16c-.25.25-.46.46-.94.46l.33-4.73L18.66 5.9c.37-.33-.08-.51-.58-.18L6.44 13.13l-4.67-1.46c-1.02-.32-1.04-1.02.21-1.5l18.26-7.04c.85-.31 1.59.2 1.31 1.47Z" />
    </svg>
  ),
  discord: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.32 4.57A19.8 19.8 0 0 0 15.4 3l-.24.5a14.6 14.6 0 0 1 4.36 1.5c-4.4-2.03-9.2-2.03-13.6 0A14.6 14.6 0 0 1 10.28 3.5L10.04 3A19.8 19.8 0 0 0 5.12 4.57C2 9.34 1.35 13.98 1.68 18.57A19.9 19.9 0 0 0 7.7 21l.44-1.02c-.66-.24-1.3-.53-1.9-.88l.47-.34c3.62 1.68 7.76 1.68 11.34 0l.47.34c-.6.35-1.24.64-1.9.88L17.06 21a19.9 19.9 0 0 0 6.02-2.43c.4-5.32-.66-9.92-2.76-14ZM8.5 15.6c-1.16 0-2.12-1.06-2.12-2.36 0-1.3.94-2.36 2.12-2.36 1.19 0 2.15 1.07 2.13 2.36 0 1.3-.95 2.36-2.13 2.36Zm7 0c-1.17 0-2.12-1.06-2.12-2.36 0-1.3.94-2.36 2.12-2.36 1.19 0 2.15 1.07 2.13 2.36 0 1.3-.94 2.36-2.13 2.36Z" />
    </svg>
  ),
  youtube: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.5a3 3 0 0 0-2.1-2.12C19.55 3.88 12 3.88 12 3.88s-7.55 0-9.4.5A3 3 0 0 0 .5 6.5C0 8.36 0 12 0 12s0 3.64.5 5.5a3 3 0 0 0 2.1 2.12c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.12C24 15.64 24 12 24 12s0-3.64-.5-5.5ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  ),
  github: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.46c.53.1.72-.23.72-.5v-1.8c-2.92.64-3.54-1.25-3.54-1.25-.48-1.22-1.17-1.54-1.17-1.54-.95-.65.08-.64.08-.64 1.05.08 1.6 1.08 1.6 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.66-1.4-2.33-.27-4.78-1.17-4.78-5.2 0-1.15.4-2.09 1.08-2.83-.1-.27-.47-1.34.1-2.8 0 0 .88-.28 2.88 1.08a10 10 0 0 1 5.24 0c2-1.36 2.88-1.08 2.88-1.08.57 1.46.2 2.53.1 2.8.68.74 1.08 1.68 1.08 2.83 0 4.04-2.46 4.93-4.8 5.19.38.33.72.98.72 1.98v2.93c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5Z" />
    </svg>
  ),
};

export function Footer() {
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="container-wide">
        <div className="footer-grid">
          <div className="footer-brand footer-col">
            <Link href="/" aria-label="Aegis home">
              <AegisLogo size={32} withWordmark />
            </Link>
            <p>{`Automate. Protect. Maximize. Non-custodial crypto trading automation across CEXs and DEXs.`}</p>
            <div className="social-row">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SOCIAL_ICONS[s.icon]}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer-col">
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-baseline">
          <span>Non-custodial by design. Aegis never holds your funds.</span>
          <span>© {year} Aegis. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
