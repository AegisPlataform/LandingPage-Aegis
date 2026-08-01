/**
 * Central site configuration: canonical URLs, navigation, footer columns and
 * social links. Import from here instead of hard-coding strings in components.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aegis-trader.com"
).replace(/\/$/, "");

// No dedicated app domain yet — fall back to the site so "Launch App" isn't a
// dead link. Set NEXT_PUBLIC_APP_URL once the dashboard has its own domain.
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://www.aegis-trader.com"
).replace(/\/$/, "");

export const SITE_NAME = "Aegis";
export const SITE_TAGLINE = "Automate. Protect. Maximize.";
export const SITE_DESCRIPTION =
  "Aegis is a non-custodial, wallet-first automation platform for crypto trading across CEXs and DEXs — intelligent strategies, deterministic risk controls and bank-grade security.";

export const CONTACT_EMAIL = "hello@aegis-trader.com";

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "/features" },
  { label: "Security", href: "/security" },
  { label: "Integrations", href: "/integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "/blog" },
];

export type FooterColumn = { title: string; links: NavLink[] };

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Integrations", href: "/integrations" },
      { label: "Pricing", href: "/pricing" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Status", href: "/status" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Strategies", href: "/features#automation" },
      { label: "Risk engine", href: "/features#risk" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export type SocialLink = { label: string; href: string; icon: string };

/** icon = key resolved in the Footer's inline-SVG map. */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "X", href: "https://x.com/aegis", icon: "x" },
  { label: "Telegram", href: "https://t.me/aegis", icon: "telegram" },
  { label: "Discord", href: "https://discord.gg/aegis", icon: "discord" },
  { label: "YouTube", href: "https://youtube.com/@aegis", icon: "youtube" },
  { label: "GitHub", href: "https://github.com/aegis", icon: "github" },
];
