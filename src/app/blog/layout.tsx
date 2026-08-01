import type { ReactNode } from "react";
import { RootProvider } from "fumadocs-ui/provider/next";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { baseOptions } from "@/lib/layout.shared";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ enabled: false }}>
      <HomeLayout {...baseOptions()}>
        <main style={{ maxWidth: 768, margin: "0 auto", padding: "48px 16px 96px", width: "100%" }}>
          {children}
        </main>
      </HomeLayout>
    </RootProvider>
  );
}
