"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { NAV_LINKS, APP_URL } from "@/lib/site";
import { AegisLogo } from "@/components/ui/AegisLogo";
import { GoldButton } from "@/components/ui/GoldButton";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Rendered via a portal to <body> so the fixed overlay escapes the header's
  // containing block (the header uses backdrop-filter, which would otherwise
  // trap position:fixed inside it).
  const overlay = open ? (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mobile-menu__top container-wide">
        <Link href="/" aria-label="Aegis home" onClick={() => setOpen(false)}>
          <AegisLogo size={30} withWordmark />
        </Link>
        <button
          className="icon-btn"
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <nav className="mobile-menu__links container-wide" aria-label="Mobile">
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="mobile-menu__cta container-wide">
        <GoldButton href={APP_URL} size="lg">
          Launch App
        </GoldButton>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        className="icon-btn nav-toggle"
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>

      {mounted && overlay ? createPortal(overlay, document.body) : null}
    </>
  );
}
