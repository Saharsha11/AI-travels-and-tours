"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

function RealisticPlane() {
  const groupRef = useRef<THREE.Group>(null);

  // Swept Wing Geometry
  const wingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.09);
    shape.lineTo(0.42, -0.09);
    shape.lineTo(0.42, -0.14);
    shape.lineTo(0.02, -0.04);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelSize: 0.003,
      bevelThickness: 0.003,
      bevelSegments: 2,
    });
  }, []);

  // Swept Vertical Tail Fin Geometry
  const tailGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(-0.14, 0);
    shape.lineTo(-0.2, 0.16);
    shape.lineTo(-0.13, 0.16);
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.012,
      bevelEnabled: true,
      bevelSize: 0.002,
      bevelThickness: 0.002,
      bevelSegments: 1,
    });
  }, []);

  useEffect(() => {
    return () => {
      wingGeo.dispose();
      tailGeo.dispose();
    };
  }, [wingGeo, tailGeo]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * 0.7;
    const radius = 1.72;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius;
    const y = Math.sin(t) * 0.42;

    groupRef.current.position.set(x, y, z);

    const nextT = t + 0.05;
    const nx = Math.cos(nextT) * radius;
    const nz = Math.sin(nextT) * radius;
    const ny = Math.sin(nextT * 1.0) * 0.42;
    groupRef.current.lookAt(nx, ny, nz);
    groupRef.current.rotateZ(-0.24);
  });

  return (
    <group ref={groupRef} scale={1.1}>
      {/* Main Passenger Fuselage */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.054, 0.048, 0.48, 24]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.25} />
      </mesh>

      {/* Aerodynamic Nose Cone */}
      <mesh position={[0, -0.002, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
        <sphereGeometry args={[0.053, 20, 20]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.22} metalness={0.25} />
      </mesh>

      {/* Tinted Cockpit Windshield */}
      <mesh position={[0, 0.028, 0.22]} rotation={[0.4, 0, 0]}>
        <boxGeometry args={[0.056, 0.022, 0.058]} />
        <meshStandardMaterial color="#022c22" roughness={0.1} metalness={0.8} />
      </mesh>

      {/* Cabin Windows Row (Left & Right) */}
      {[-0.1, -0.04, 0.02, 0.08, 0.14].map((wz, i) => (
        <group key={i}>
          <mesh position={[-0.053, 0.012, wz]}>
            <boxGeometry args={[0.004, 0.014, 0.022]} />
            <meshStandardMaterial color="#064e3b" roughness={0.15} metalness={0.6} />
          </mesh>
          <mesh position={[0.053, 0.012, wz]}>
            <boxGeometry args={[0.004, 0.014, 0.022]} />
            <meshStandardMaterial color="#064e3b" roughness={0.15} metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* Tapered Tail Cone */}
      <mesh position={[0, 0.006, -0.29]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.048, 0.16, 20]} />
        <meshStandardMaterial color="#16a34a" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Swept Right Wing */}
      <mesh
        geometry={wingGeo}
        position={[0.02, -0.014, 0.04]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.3} />
      </mesh>

      {/* Swept Left Wing */}
      <mesh
        geometry={wingGeo}
        position={[-0.02, -0.014, 0.04]}
        rotation={[Math.PI / 2, Math.PI, 0]}
      >
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.3} />
      </mesh>

      {/* Winglet Tips */}
      <mesh position={[0.42, 0.01, -0.11]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.01, 0.05, 0.045]} />
        <meshStandardMaterial color="#d97706" />
      </mesh>
      <mesh position={[-0.42, 0.01, -0.11]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.01, 0.05, 0.045]} />
        <meshStandardMaterial color="#d97706" />
      </mesh>

      {/* Detailed Twin Under-Wing Jet Engines */}
      {[-0.16, 0.16].map((ex, i) => (
        <group key={i} position={[ex, -0.04, 0.02]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.028, 0.024, 0.11, 16]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.25} metalness={0.55} />
          </mesh>
          <mesh position={[0, 0, 0.056]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.023, 0.023, 0.01, 16]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      ))}

      {/* Vertical Tail Stabilizer */}
      <mesh
        geometry={tailGeo}
        position={[-0.006, 0.02, -0.15]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <meshStandardMaterial color="#16a34a" roughness={0.3} />
      </mesh>

      {/* Horizontal Tailplanes */}
      <mesh position={[-0.085, 0.012, -0.25]} rotation={[0, 0.3, 0]}>
        <boxGeometry args={[0.15, 0.01, 0.055]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
      <mesh position={[0.085, 0.012, -0.25]} rotation={[0, -0.3, 0]}>
        <boxGeometry args={[0.15, 0.01, 0.055]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} />
      </mesh>
    </group>
  );
}

function RealEarthGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  const earthTexture = useTexture("/images/earth-texture.jpg");

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.16;
    }
  });

  const nepalPos: [number, number, number] = [0.111, 0.585, -1.076];

  return (
    <group ref={globeRef} rotation={[0.2, 3.0, 0]}>
      <mesh>
        <sphereGeometry args={[1.22, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[1.26, 48, 48]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      <mesh position={nepalPos}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={0.85}
        />
      </mesh>
    </group>
  );
}

export function HeroGlobe3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [enable3D, setEnable3D] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.innerWidth >= 768;
    const lowPower =
      typeof navigator !== "undefined" &&
      "hardwareConcurrency" in navigator &&
      navigator.hardwareConcurrency <= 2;

    if (!reduced && isDesktop && !lowPower) {
      const id = window.setTimeout(() => setEnable3D(true), 0);
      return () => window.clearTimeout(id);
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  if (!enable3D) {
    return (
      <div
        ref={containerRef}
        className="pointer-events-none flex h-44 w-44 items-center justify-center opacity-85 md:h-64 md:w-64"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          <circle
            cx="60"
            cy="60"
            r="40"
            fill="#1565a8"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <path
            d="M42 36 Q60 30 78 44 Q82 64 64 76 Q46 72 42 54 Z"
            fill="#3f9660"
            opacity="0.9"
          />
          <circle
            cx="70"
            cy="48"
            r="4.5"
            fill="#ef4444"
            stroke="#fff"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="pointer-events-none h-72 w-72 lg:h-[340px] lg:w-[340px]"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "demand"}
        camera={{ position: [0, 0.45, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[6, 4, 5]} intensity={1.35} color="#ffffff" />
        <pointLight position={[-5, -2, 3]} intensity={0.45} color="#38bdf8" />
        <Suspense fallback={null}>
          <RealEarthGlobe />
        </Suspense>
        <RealisticPlane />
      </Canvas>
    </div>
  );
}
