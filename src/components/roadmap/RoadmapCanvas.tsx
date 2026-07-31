"use client";

import dynamic from "next/dynamic";

// three.js is browser-only — load the Scene without SSR. This wrapper is a
// Client Component, which is required for `ssr: false` in the App Router.
const Scene = dynamic(() => import("./Scene").then((m) => m.Scene), {
  ssr: false,
  loading: () => <div className="roadmap-canvas__loading" />,
});

export function RoadmapCanvas() {
  return (
    <div className="roadmap-canvas">
      <Scene />
      <span className="roadmap-canvas__hint">Drag to explore · scroll to keep reading</span>
    </div>
  );
}
