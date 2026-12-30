'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function HeroKernelSculpture({ scale = 1, paused = false }: { scale?: number; paused?: boolean }) {
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (paused) return;
    if (outerRing.current) outerRing.current.rotation.z += delta * 0.16;
    if (innerRing.current) innerRing.current.rotation.x += delta * 0.24;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <Float speed={paused ? 0 : 1.1} rotationIntensity={paused ? 0 : 0.12} floatIntensity={paused ? 0 : 0.2}>
      <group scale={scale}>
        <mesh ref={coreRef}>
          <boxGeometry args={[0.92, 0.92, 0.92]} />
          <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.3} wireframe />
        </mesh>
        <mesh>
          <boxGeometry args={[0.48, 0.48, 0.48]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.45}
            roughness={0.35}
            metalness={0.6}
          />
        </mesh>
        <mesh ref={outerRing} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.38, 0.018, 16, 80]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.35} />
        </mesh>
        <mesh ref={innerRing} rotation={[0.4, Math.PI / 3, 0]}>
          <torusGeometry args={[1.08, 0.014, 16, 72]} />
          <meshStandardMaterial color="#71717a" metalness={0.5} roughness={0.4} />
        </mesh>
      </group>
    </Float>
  );
}
