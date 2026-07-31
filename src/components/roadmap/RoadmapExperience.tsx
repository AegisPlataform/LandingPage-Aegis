"use client";

import { useEffect, useState } from "react";
import "./roadmap.css";
import { RoadmapCanvas } from "./RoadmapCanvas";

/**
 * Progressive enhancement gate. The 3D scene renders only when the client can
 * handle it (WebGL available, wide enough viewport, motion allowed). Otherwise
 * nothing renders here — the always-present 2D timeline below carries the
 * content. SSR and no-JS therefore never see a broken canvas.
 */
export function RoadmapExperience() {
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.innerWidth >= 768;
    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      webgl = !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      webgl = false;
    }
    setCapable(!reduce && wide && webgl);
  }, []);

  if (!capable) return null;
  return <RoadmapCanvas />;
}
