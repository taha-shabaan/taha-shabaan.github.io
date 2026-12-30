'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function HeroKernelSculpture({ scale = 1 }: { scale?: number }) {
  const outerRing = useRef<THREE.Mesh>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRing.current) outerRing.current.rotation.z += delta * 0.22;
    if (innerRing.current) innerRing.current.rotation.x += delta * 0.34;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.rotation.x += delta * 0.14;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.3}>
      <group scale={scale}>
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[0.82, 1]} />
          <meshStandardMaterial color="#0e7490" emissive="#38bdf8" emissiveIntensity={0.55} wireframe />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={1.2}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>
        <mesh ref={outerRing} rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.42, 0.022, 16, 80]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} />
        </mesh>
        <mesh ref={innerRing} rotation={[0.4, Math.PI / 3, 0]}>
          <torusGeometry args={[1.12, 0.016, 16, 72]} />
          <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={0.7} />
        </mesh>
      </group>
    </Float>
  );
}
