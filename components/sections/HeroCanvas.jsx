"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function OrbitalNode({ radius, speed, offset, color, tilt }) {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    const x = Math.cos(t) * radius;
    const y = Math.sin(t) * radius * Math.cos(tilt);
    const z = Math.sin(t) * radius * Math.sin(tilt);
    ref.current.position.set(x, y, z);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.075, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.6}
      />
    </mesh>
  );
}

function StudioSculpture({ pointerRef }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const shellRef = useRef(null);
  const ringOneRef = useRef(null);
  const ringTwoRef = useRef(null);

  const particles = useMemo(
    () => [
      { pos: [-1.8, 1.1, -0.5], scale: 0.08, speed: 0.8 },
      { pos: [1.7, -1.0, 0.3], scale: 0.09, speed: 1.1 },
      { pos: [-1.4, -1.2, 0.4], scale: 0.07, speed: 0.9 },
      { pos: [1.5, 1.25, -0.4], scale: 0.075, speed: 1.0 },
      { pos: [0.2, 1.75, -0.6], scale: 0.06, speed: 1.2 },
    ],
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotY = pointerRef.current.x * 0.45;
      const targetRotX = -pointerRef.current.y * 0.35;
      groupRef.current.rotation.y +=
        (targetRotY - groupRef.current.rotation.y) * 0.06;
      groupRef.current.rotation.x +=
        (targetRotX - groupRef.current.rotation.x) * 0.06;
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.35;
      coreRef.current.rotation.x += delta * 0.2;
    }

    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.18;
      shellRef.current.rotation.z += delta * 0.12;
    }

    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.32;
    }

    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.26;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Glowing inner solid faceted core */}
      <mesh ref={coreRef} scale={0.78}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#4f46e5"
          emissive="#22d3ee"
          emissiveIntensity={0.45}
          metalness={0.75}
          roughness={0.2}
        />
      </mesh>

      {/* Outer iridescent wireframe lattice */}
      <mesh ref={shellRef} scale={1.18}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#22d3ee"
          emissiveIntensity={0.35}
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Orbital Ring 1 */}
      <mesh ref={ringOneRef} rotation={[Math.PI / 3, 0.35, 0]}>
        <torusGeometry args={[1.55, 0.018, 16, 96]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.75}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Orbital Ring 2 */}
      <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.45, 0]}>
        <torusGeometry args={[1.82, 0.014, 16, 96]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#6366f1"
          emissiveIntensity={0.65}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Orbiting glowing nodes */}
      <OrbitalNode
        radius={1.55}
        speed={0.95}
        offset={0}
        color="#22d3ee"
        tilt={Math.PI / 3}
      />
      <OrbitalNode
        radius={1.82}
        speed={-0.75}
        offset={2.1}
        color="#818cf8"
        tilt={-Math.PI / 3.2}
      />

      {/* Floating ambient micro-octahedrons */}
      {particles.map((p, idx) => (
        <mesh key={idx} position={p.pos} scale={p.scale}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#22d3ee" : "#818cf8"}
            emissive={idx % 2 === 0 ? "#22d3ee" : "#6366f1"}
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroCanvas({ pointerRef }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} />
      <pointLight position={[3, 3, 4]} intensity={2.2} color="#22d3ee" />
      <pointLight position={[-3, -3, 3]} intensity={1.8} color="#6366f1" />
      <StudioSculpture pointerRef={pointerRef} />
    </Canvas>
  );
}
