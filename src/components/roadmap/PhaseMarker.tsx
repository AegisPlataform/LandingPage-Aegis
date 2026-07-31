"use client";

import { useState } from "react";
import { Html } from "@react-three/drei";
import type { Phase } from "./roadmap-data";
import { STATUS_LABEL } from "./roadmap-data";

/** A floating octahedron gem + an HTML label card for a single roadmap phase. */
export function PhaseMarker({ phase }: { phase: Phase }) {
  const [hover, setHover] = useState(false);
  const planned = phase.status === "planned";

  return (
    <group position={phase.position}>
      <mesh
        scale={hover ? 1.28 : 1}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = "auto";
        }}
      >
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color="#c49a4c"
          emissive="#e3bd71"
          emissiveIntensity={hover ? 0.95 : 0.4}
          metalness={0.9}
          roughness={0.25}
          wireframe={planned}
          transparent
          opacity={planned ? 0.9 : 1}
        />
      </mesh>

      <Html position={[0, 1.05, 0]} center distanceFactor={11} className="rm-card">
        <div className="rm-card__inner">
          <span className="rm-card__phase">
            {phase.phase} · {STATUS_LABEL[phase.status]}
          </span>
          <span className="rm-card__name">{phase.name}</span>
        </div>
      </Html>
    </group>
  );
}
