import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial, Points, PointMaterial, Text } from "@react-three/drei";
import * as THREE from "three";
import { heroTechIcons } from "@/data/skills";

function CoreObject({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const scale = Math.min(1.15, Math.max(0.62, viewport.width / 8));

  useFrame((state, delta) => {
    if (!group.current) return;
    if (!reduced) group.current.rotation.y += delta * 0.16;
    const { x, y } = state.pointer;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.3, 0.05);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, x * 0.35, 0.05);
  });

  return (
    <group ref={group} scale={scale}>
      <Icosahedron args={[1.35, 6]}>
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#4c1d95"
          emissiveIntensity={0.55}
          roughness={0.15}
          metalness={0.85}
          distort={reduced ? 0.1 : 0.35}
          speed={reduced ? 0 : 1.6}
        />
      </Icosahedron>
      <Icosahedron args={[1.95, 1]}>
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.18} />
      </Icosahedron>
    </group>
  );
}

function TechRing({ reduced, count }: { reduced: boolean; count: number }) {
  const group = useRef<THREE.Group>(null);
  const labels = heroTechIcons.slice(0, count);

  useFrame((_, delta) => {
    if (group.current && !reduced) group.current.rotation.y -= delta * 0.1;
  });

  return (
    <group ref={group}>
      {labels.map((label, i) => {
        const angle = (i / labels.length) * Math.PI * 2;
        const radius = 3;
        return (
          <Float key={label} speed={reduced ? 0 : 1.4} floatIntensity={reduced ? 0 : 0.7} rotationIntensity={0.2}>
            <Text
              position={[Math.cos(angle) * radius, Math.sin(angle * 1.6) * 0.9, Math.sin(angle) * radius]}
              fontSize={0.28}
              color="#c4b5fd"
              anchorX="center"
              anchorY="middle"
            >
              {label}
            </Text>
          </Float>
        );
      })}
    </group>
  );
}

function Sparks({ count }: { count: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.cos(phi) * 0.6;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  return (
    <Points positions={positions} stride={3}>
      <PointMaterial transparent color="#67e8f9" size={0.045} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

export default function Hero3D({
  reduced = false,
  isMobile = false,
}: {
  reduced?: boolean;
  isMobile?: boolean;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 45 }}
      dpr={[1, isMobile ? 1.3 : 1.8]}
      gl={{ antialias: !isMobile, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
    >
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 5]} intensity={40} color="#a78bfa" />
      <pointLight position={[-5, -3, -3]} intensity={30} color="#22d3ee" />
      <Suspense fallback={null}>
        <Float speed={reduced ? 0 : 1.1} floatIntensity={reduced ? 0 : 0.6} rotationIntensity={0.15}>
          <CoreObject reduced={reduced} />
        </Float>
        <TechRing reduced={reduced} count={isMobile ? 5 : 8} />
        <Sparks count={isMobile ? 120 : 320} />
      </Suspense>
    </Canvas>
  );
}
