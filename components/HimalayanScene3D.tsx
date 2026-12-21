"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PEAKS = [
  { pos: [-4.2, -0.3, -2.5] as [number, number, number], scale: [1.8, 2.5, 1.8] as [number, number, number], color: "#13315C" },
  { pos: [-2.1, 0.1, -1.8] as [number, number, number], scale: [2.1, 3.2, 2.1] as [number, number, number], color: "#0B2545" },
  { pos: [0.1, 0.45, -2.2] as [number, number, number], scale: [2.4, 3.9, 2.4] as [number, number, number], color: "#17427A" },
  { pos: [2.5, 0.0, -1.9] as [number, number, number], scale: [2.0, 3.0, 2.0] as [number, number, number], color: "#0B2545" },
  { pos: [4.5, -0.35, -2.6] as [number, number, number], scale: [1.9, 2.4, 1.9] as [number, number, number], color: "#13315C" },
];

function HimalayanPeaks({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  useFrame((state) => {
    const p = scrollProgress.current;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, (p - 0.5) * 2.4, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 1.1 + p * 0.7, 0.06);
    state.camera.lookAt(0, 0.4, -2);
  });

  return (
    <group>
      {PEAKS.map((peak, i) => (
        <group key={i} position={peak.pos}>
          {/* Mountain Body */}
          <mesh>
            <coneGeometry args={[peak.scale[0], peak.scale[1], 5]} />
            <meshStandardMaterial color={peak.color} flatShading roughness={0.85} />
          </mesh>
          {/* Snow Cap */}
          <mesh position={[0, peak.scale[1] * 0.34, 0]}>
            <coneGeometry args={[peak.scale[0] * 0.33, peak.scale[1] * 0.33, 5]} />
            <meshStandardMaterial color="#F8FAFC" flatShading roughness={0.5} />
          </mesh>
        </group>
      ))}
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.45, -2]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#071830" roughness={0.95} />
      </mesh>
    </group>
  );
}

export function HimalayanScene3D() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const scrollProgress = useRef(0.5);
  const [enable3D, setEnable3D] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.innerWidth >= 768;
    if (!reduced && isDesktop) {
      const id = window.setTimeout(() => setEnable3D(true), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(wrapperRef.current);

    const onScroll = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const current = window.innerHeight - rect.top;
      scrollProgress.current = Math.min(1, Math.max(0, current / total));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#071830] via-[#0B2545] to-[#133866] py-14 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              3D Himalayan Panorama
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold sm:text-3xl">
              High Peaks &amp; Sacred Ridges
            </h2>
          </div>
          <p className="max-w-md text-sm text-white/75">
            As you scroll, the camera glides across our low-poly Himalayan
            skyline.
          </p>
        </div>

        <div className="mt-8 h-64 w-full overflow-hidden rounded-3xl bg-[#061428] ring-1 ring-white/15 sm:h-80">
          {enable3D ? (
            <Canvas
              dpr={[1, 1.5]}
              frameloop={inView ? "always" : "demand"}
              camera={{ position: [0, 1.3, 5.8], fov: 44 }}
              gl={{ antialias: true }}
            >
              <ambientLight intensity={0.65} />
              <directionalLight position={[6, 7, 4]} intensity={1.3} color="#FF7A30" />
              <directionalLight position={[-5, 4, 3]} intensity={0.9} color="#13A8E0" />
              <HimalayanPeaks scrollProgress={scrollProgress} />
            </Canvas>
          ) : (
            <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-[#0B2545] to-[#061428]">
              <svg viewBox="0 0 800 220" className="h-full w-full" preserveAspectRatio="none">
                <path d="M0 220 L140 95 L260 155 L400 55 L540 150 L680 85 L800 175 L800 220 Z" fill="#13315C" />
                <path d="M400 55 L438 92 L414 86 L388 96 Z M140 95 L168 122 L150 118 L130 126 Z" fill="#F8FAFC" opacity="0.7" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
