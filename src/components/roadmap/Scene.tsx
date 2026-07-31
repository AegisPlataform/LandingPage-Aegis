"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { PHASES } from "./roadmap-data";
import { RoadmapPath } from "./RoadmapPath";
import { PhaseMarker } from "./PhaseMarker";

function Particles() {
  const positions = useMemo(() => {
    const arr = new Float32Array(150 * 3);
    for (let i = 0; i < 150; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 28;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#e3bd71"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

export function Scene() {
  return (
    <Canvas camera={{ position: [0, 2.6, 13], fov: 42 }} dpr={[1, 1.6]} gl={{ antialias: true }}>
      <color attach="background" args={["#07080a"]} />
      <fog attach="fog" args={["#07080a", 11, 30]} />

      <ambientLight intensity={0.35} />
      <directionalLight position={[6, 8, 6]} intensity={1.3} color="#e3bd71" />
      <pointLight position={[-9, -4, -6]} intensity={0.45} color="#6b9fff" />

      <RoadmapPath />
      {PHASES.map((p) => (
        <Float key={p.id} speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
          <PhaseMarker phase={p} />
        </Float>
      ))}
      <Particles />

      <OrbitControls
        makeDefault
        target={[0, 0.6, -1.3]}
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.85}
      />
    </Canvas>
  );
}
