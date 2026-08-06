/**
 * Central site configuration: canonical URLs, navigation, footer columns and
 * social links. Import from here instead of hard-coding strings in components.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.aegis-trader.com"
).replace(/\/$/, "");

// "Launch App" / "Connect Wallet" target — the deployed Aegis app.
export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? "https://dashboard.aegis-trader.com/dashboard"
).replace(/\/$/, "");

export const SITE_NAME = "Aegis";
export const SITE_TAGLINE = "Automate. Protect. Maximize.";
export const SITE_DESCRIPTION =
  "Aegis is a non-custodial, wallet-first automation platform for crypto trading across CEXs and DEXs — intelligent strategies, deterministic risk controls and bank-grade security.";

/**
 * Role-based contact addresses.
 * - CONTACT_EMAIL: general inquiries (Contact page, footer).
 * - SUPPORT_EMAIL: product help / support channel.
 * - ADMIN_EMAIL: legal & administrative contact (Privacy, Terms).
 */
export const CONTACT_EMAIL = "contact@aegis-trader.com";
export const SUPPORT_EMAIL = "support@aegis-trader.com";
export const ADMIN_EMAIL = "admin@aegis-trader.com";

/** Legal entity operating Aegis. Company name pending; CNPJ shown in the footer. */
export const COMPANY_CNPJ = "65.513.832/0001-57";

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "/features" },
  { label: "Security", href: "/security" },
  { label: "Integrations", href: "/integrations" },
  { label: "Pricing", href: "/pricing" },
  { label: "Tokenomics", href: "/tokenomics" },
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
      { label: "Tokenomics", href: "/tokenomics" },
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

/** Official contact channels. */
export const WHATSAPP_NUMBER = "+1 (361) 209-8552";
export const WHATSAPP_URL = "https://wa.me/13612098552";
export const TELEGRAM_HANDLE = "@AegisTraderSupport";
export const TELEGRAM_URL = "https://t.me/AegisTraderSupport";
export const INSTAGRAM_HANDLE = "@aegis_trader_";
export const INSTAGRAM_URL = "https://instagram.com/aegis_trader_";
export const THREADS_HANDLE = "@aegis_trader_";
export const THREADS_URL = "https://www.threads.net/@aegis_trader_";

export type SocialLink = { label: string; href: string; icon: string };

/** icon = key resolved in the Footer's inline-SVG map. */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "WhatsApp", href: WHATSAPP_URL, icon: "whatsapp" },
  { label: "Telegram", href: TELEGRAM_URL, icon: "telegram" },
  { label: "Instagram", href: INSTAGRAM_URL, icon: "instagram" },
  { label: "Threads", href: THREADS_URL, icon: "threads" },
];
