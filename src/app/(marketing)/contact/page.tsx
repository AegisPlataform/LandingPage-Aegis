import type { Metadata } from "next";
import { GoldButton } from "@/components/ui/GoldButton";
import { EyeIcon, LinkIcon, ShieldIcon, BellIcon } from "@/components/ui/icons";
import {
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  APP_URL,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
  TELEGRAM_HANDLE,
  TELEGRAM_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  THREADS_HANDLE,
  THREADS_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the Aegis team by email, WhatsApp, Telegram, Instagram, or Threads. Non-custodial by design — we never DM first or ask for your keys.",
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <span className="page-hero__glow" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 style={{ marginTop: 16 }}>Get in touch</h1>
          <p className="lead" style={{ marginInline: "auto" }}>
            Questions about wallet-first trading, integrations, or security? Pick
            the channel that suits you. There is no form to fill out — just reach
            out directly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-methods">
            <div className="contact-card">
              <div className="contact-card__icon">
                <EyeIcon />
              </div>
              <h3>Email</h3>
              <p>
                Best for detailed questions, security reports, and partnership
                inquiries.
              </p>
              <a href={"mailto:" + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <BellIcon />
              </div>
              <h3>Support</h3>
              <p>
                Already trading? Get help with your account, connections, and
                orders.
              </p>
              <a href={"mailto:" + SUPPORT_EMAIL}>{SUPPORT_EMAIL}</a>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <LinkIcon />
              </div>
              <h3>WhatsApp</h3>
              <p>Message us directly for quick questions during business hours.</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                {WHATSAPP_NUMBER}
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <LinkIcon />
              </div>
              <h3>Telegram</h3>
              <p>Join the community and follow product updates in real time.</p>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                {TELEGRAM_HANDLE}
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <LinkIcon />
              </div>
              <h3>Instagram</h3>
              <p>Follow along for announcements, visuals, and behind the scenes.</p>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                {INSTAGRAM_HANDLE}
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-card__icon">
                <LinkIcon />
              </div>
              <h3>Threads</h3>
              <p>Join the conversation and reach us in the open.</p>
              <a href={THREADS_URL} target="_blank" rel="noopener noreferrer">
                {THREADS_HANDLE}
              </a>
            </div>
          </div>

          <div className="status-banner" style={{ marginTop: 40 }}>
            <div className="status-list">
              <div className="status-row">
                <ShieldIcon />
                <span>
                  Aegis is non-custodial. We will never DM you first, and no one
                  on the team will ever ask for your private keys, seed phrase, or
                  a signature to verify your wallet. Treat any such message as a
                  scam.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Prefer to explore first?</h2>
            <p>
              Connect a wallet and try Aegis in paper mode — no email, no sign-up.
            </p>
            <GoldButton href={APP_URL} size="lg">
              Visit the Platform
            </GoldButton>
          </div>
        </div>
      </section>
    </>
  );
}
