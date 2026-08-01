import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { AegisLogo } from "@/components/ui/AegisLogo";

/** Shared options for the Fumadocs DocsLayout (nav title + top links). */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <AegisLogo size={24} />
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
      { text: "Docs", url: "/docs" },
      { text: "Blog", url: "/blog" },
    ],
  };
}
