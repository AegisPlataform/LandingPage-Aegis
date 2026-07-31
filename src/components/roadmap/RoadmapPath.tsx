"use client";

import { useMemo } from "react";
import {
  CatmullRomCurve3,
  Vector3,
  TubeGeometry,
} from "three";
import { PHASES } from "./roadmap-data";

/** The glowing "golden path" tube threading through every phase marker. */
export function RoadmapPath() {
  const geometry = useMemo(() => {
    const points = PHASES.map((p) => new Vector3(...p.position));
    const curve = new CatmullRomCurve3(points, false, "catmullrom", 0.4);
    return new TubeGeometry(curve, 90, 0.05, 10, false);
  }, []);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color="#c49a4c"
        emissive="#7a5c22"
        emissiveIntensity={0.55}
        metalness={0.85}
        roughness={0.3}
      />
    </mesh>
  );
}
