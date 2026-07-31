import Link from "next/link";
import { NAV_LINKS, APP_URL } from "@/lib/site";
import { AegisLogo } from "@/components/ui/AegisLogo";
import { GoldButton } from "@/components/ui/GoldButton";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="site-header">
      <div className="container-wide site-header__inner">
        <Link href="/" aria-label="Aegis home">
          <AegisLogo size={30} withWordmark />
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <ThemeToggle />
          <GoldButton href={APP_URL} className="header-cta">
            Launch App
          </GoldButton>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
