import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { LogoMark } from "@/components/ui/LogoMark";

/** Shared options for the Fumadocs DocsLayout (nav title + top links). */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <LogoMark size={22} />
          <span style={{ fontWeight: 650, letterSpacing: "0.2em", fontSize: 15 }}>AEGIS</span>
        </>
      ),
      url: "/",
    },
    links: [
      { text: "Home", url: "/" },
      { text: "Features", url: "/features" },
      { text: "Security", url: "/security" },
      { text: "Pricing", url: "/pricing" },
    ],
  };
}
