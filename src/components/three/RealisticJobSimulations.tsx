'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { SystemId } from '@/data/portfolioData';

interface SimulationProps {
  paused: boolean;
  pulseTrigger: number;
  scale?: number;
}

export function NamyLiveSimulation({ paused, pulseTrigger, scale = 1 }: SimulationProps) {
  const ringRef = useRef<THREE.Group>(null);
  const receiptPacket = useRef<THREE.Mesh>(null);
  const invoicePacket = useRef<THREE.Mesh>(null);
  const vatPacket = useRef<THREE.Mesh>(null);
  const bar0 = useRef<THREE.Mesh>(null);
  const bar1 = useRef<THREE.Mesh>(null);
  const bar2 = useRef<THREE.Mesh>(null);
  const burstRing = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const burstEnergy = useRef(0);
  const lastTrigger = useRef(pulseTrigger);

  const moduleCoords = useMemo(() => {
    const r = 1.65;
    return Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return { x: Math.cos(a) * r, z: Math.sin(a) * r, angle: a };
    });
  }, []);

  const receiptCurve = useMemo(
    () => new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.65, 0.35, 0), new THREE.Vector3(-0.8, 1.15, 0.25), new THREE.Vector3(0, 0.65, 0.45)),
    []
  );
  const invoiceCurve = useMemo(
    () => new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.65, 0.45), new THREE.Vector3(0.75, 1.05, 0.1), new THREE.Vector3(1.65, 0.35, 0)),
    []
  );
  const vatCurve = useMemo(
    () => new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.25, 0), new THREE.Vector3(0, 1.25, -0.75), new THREE.Vector3(0, 0.35, -1.65)),
    []
  );

  const receiptPts = useMemo(() => receiptCurve.getPoints(24).map((p) => [p.x, p.y, p.z] as [number, number, number]), [receiptCurve]);
  const invoicePts = useMemo(() => invoiceCurve.getPoints(24).map((p) => [p.x, p.y, p.z] as [number, number, number]), [invoiceCurve]);
  const vatPts = useMemo(() => vatCurve.getPoints(24).map((p) => [p.x, p.y, p.z] as [number, number, number]), [vatCurve]);

  useFrame((_, delta) => {
    if (pulseTrigger !== lastTrigger.current) {
      lastTrigger.current = pulseTrigger;
      burstEnergy.current = 1;
    }
    if (paused) return;

    const speedBoost = 1 + burstEnergy.current * 2.2;
    timeRef.current += delta * 0.55 * speedBoost;
    burstEnergy.current = Math.max(0, burstEnergy.current - delta * 0.85);
    const t = timeRef.current;

    if (ringRef.current) ringRef.current.rotation.y += delta * 0.12 * speedBoost;
    if (receiptPacket.current) receiptPacket.current.position.copy(receiptCurve.getPoint(t % 1));

    const bars = [bar0.current, bar1.current, bar2.current];
    bars.forEach((b, idx) => {
      if (!b) return;
      const h = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.2 + idx * 1.4));
      b.scale.y = h;
      b.position.y = -0.15 + h * 0.32;
    });

    if (invoicePacket.current) invoicePacket.current.position.copy(invoiceCurve.getPoint((t + 0.35) % 1));
    if (vatPacket.current) vatPacket.current.position.copy(vatCurve.getPoint((t + 0.65) % 1));

    if (burstRing.current) {
      const s = 1 + (1 - burstEnergy.current) * 1.3;
      burstRing.current.scale.set(s, s, 1);
      (burstRing.current.material as THREE.MeshBasicMaterial).opacity = burstEnergy.current * 0.85;
    }
  });

  return (
    <group scale={scale}>
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.58, 0.62, 0.72, 6]} />
        <meshStandardMaterial color="#181b24" emissive="#0ea5e9" emissiveIntensity={0.45} metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.66, 0.66, 0.18, 24]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.7} wireframe />
      </mesh>

      <group position={[0, 0.28, 0.45]}>
        <mesh ref={bar0} position={[-0.24, 0, 0]}>
          <boxGeometry args={[0.14, 0.7, 0.14]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.8} />
        </mesh>
        <mesh ref={bar1} position={[0, 0, 0]}>
          <boxGeometry args={[0.14, 0.7, 0.14]} />
          <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={0.85} />
        </mesh>
        <mesh ref={bar2} position={[0.24, 0, 0]}>
          <boxGeometry args={[0.14, 0.7, 0.14]} />
          <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.75} />
        </mesh>
      </group>

      <group ref={ringRef} position={[0, -0.25, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.65, 0.018, 12, 64]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.5} />
        </mesh>
        {moduleCoords.map((m, idx) => (
          <group key={idx} position={[m.x, 0.12, m.z]} rotation={[0, -m.angle, 0]}>
            <mesh>
              <boxGeometry args={[0.28, 0.56, 0.34]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#1e293b' : '#172554'}
                emissive={idx % 2 === 0 ? '#38bdf8' : '#3b82f6'}
                emissiveIntensity={0.55}
                metalness={0.75}
                roughness={0.28}
              />
            </mesh>
            <Line points={[[0, 0, 0], [-m.x, 0, -m.z]]} color="#38bdf8" lineWidth={1} transparent opacity={0.32} />
          </group>
        ))}
      </group>

      <Line points={receiptPts} color="#34d399" lineWidth={1.6} transparent opacity={0.65} />
      <Line points={invoicePts} color="#38bdf8" lineWidth={1.6} transparent opacity={0.65} />
      <Line points={vatPts} color="#818cf8" lineWidth={1.6} transparent opacity={0.65} />

      <mesh ref={receiptPacket}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={invoicePacket}>
        <sphereGeometry args={[0.09, 14, 14]} />
        <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={vatPacket}>
        <sphereGeometry args={[0.085, 14, 14]} />
        <meshStandardMaterial color="#c7d2fe" emissive="#818cf8" emissiveIntensity={1.8} />
      </mesh>

      <mesh ref={burstRing} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <ringGeometry args={[1.05, 1.15, 48]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function GenZLiveSimulation({ paused, pulseTrigger, scale = 1 }: SimulationProps) {
  const paymobPkt = useRef<THREE.Mesh>(null);
  const kashierPkt = useRef<THREE.Mesh>(null);
  const bostaParcel = useRef<THREE.Mesh>(null);
  const s3PktA = useRef<THREE.Mesh>(null);
  const s3PktB = useRef<THREE.Mesh>(null);
  const etagHalo = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const burst = useRef(0);
  const lastTrigger = useRef(pulseTrigger);

  const s3Curve = useMemo(
    () => new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.35, 0.45, -0.65), new THREE.Vector3(0, 1.65, -0.65), new THREE.Vector3(1.35, 0.55, -0.65)),
    []
  );
  const bostaCurve = useMemo(
    () => new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0.15, 0.75), new THREE.Vector3(0.85, 0.85, 1.05), new THREE.Vector3(1.5, 0.05, 0.75)),
    []
  );
  const s3Pts = useMemo(() => s3Curve.getPoints(28).map((p) => [p.x, p.y, p.z] as [number, number, number]), [s3Curve]);
  const bostaPts = useMemo(() => bostaCurve.getPoints(22).map((p) => [p.x, p.y, p.z] as [number, number, number]), [bostaCurve]);

  useFrame((_, delta) => {
    if (pulseTrigger !== lastTrigger.current) {
      lastTrigger.current = pulseTrigger;
      burst.current = 1;
    }
    if (paused) return;

    const mult = 1 + burst.current * 2;
    timeRef.current += delta * 0.65 * mult;
    burst.current = Math.max(0, burst.current - delta * 0.8);
    const t = timeRef.current;

    const pPay = t % 1;
    if (paymobPkt.current) paymobPkt.current.position.set(-1.35 + pPay * 1.35, 0.15, 0.45 + pPay * 0.3);
    if (kashierPkt.current) {
      const pK = (t + 0.5) % 1;
      kashierPkt.current.position.set(-1.35 + pK * 1.35, 0.15, 1.05 - pK * 0.3);
    }

    if (bostaParcel.current) {
      bostaParcel.current.position.copy(bostaCurve.getPoint((t * 0.85) % 1));
      bostaParcel.current.rotation.y += delta * 1.5;
    }

    const pS3A = t % 1;
    const pS3B = (t + 0.5) % 1;
    if (s3PktA.current) s3PktA.current.position.copy(s3Curve.getPoint(pS3A));
    if (s3PktB.current) s3PktB.current.position.copy(s3Curve.getPoint(pS3B));

    if (etagHalo.current) {
      const arrived = pS3A > 0.86 || pS3B > 0.86 || burst.current > 0.2;
      (etagHalo.current.material as THREE.MeshBasicMaterial).opacity = arrived ? 0.9 : 0.2;
    }
  });

  return (
    <group scale={scale}>
      <mesh position={[-1.35, 0.05, -0.65]}>
        <cylinderGeometry args={[0.36, 0.42, 1.15, 8]} />
        <meshStandardMaterial color="#1e3a8a" emissive="#3b82f6" emissiveIntensity={0.55} metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[1.35, 0.12, -0.65]}>
        <cylinderGeometry args={[0.4, 0.46, 1.3, 8]} />
        <meshStandardMaterial color="#111827" emissive="#38bdf8" emissiveIntensity={0.75} metalness={0.75} roughness={0.22} />
      </mesh>
      <mesh ref={etagHalo} rotation={[-Math.PI / 2, 0, 0]} position={[1.35, 0.82, -0.65]}>
        <ringGeometry args={[0.42, 0.54, 32]} />
        <meshBasicMaterial color="#34d399" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>

      <Line points={s3Pts} color="#38bdf8" lineWidth={2} transparent opacity={0.8} />
      <mesh ref={s3PktA}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshStandardMaterial color="#e0f2fe" emissive="#38bdf8" emissiveIntensity={2} />
      </mesh>
      <mesh ref={s3PktB}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshStandardMaterial color="#a7f3d0" emissive="#34d399" emissiveIntensity={1.8} />
      </mesh>

      <Line points={[[-1.35, 0.15, 0.45], [0, 0.15, 0.75]]} color="#60a5fa" lineWidth={1.5} transparent opacity={0.65} />
      <Line points={[[-1.35, 0.15, 1.05], [0, 0.15, 0.75]]} color="#818cf8" lineWidth={1.5} transparent opacity={0.65} />
      <Line points={bostaPts} color="#34d399" lineWidth={1.8} transparent opacity={0.75} />

      <mesh position={[0, 0.15, 0.75]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={1.0} metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh ref={paymobPkt}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#93c5fd" emissive="#3b82f6" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={kashierPkt}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#c7d2fe" emissive="#818cf8" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={bostaParcel}>
        <boxGeometry args={[0.22, 0.18, 0.22]} />
        <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

export function LeopardLiveSimulation({ paused, pulseTrigger, scale = 1 }: SimulationProps) {
  const dropGroup = useRef<THREE.Group>(null);
  const railPkt0 = useRef<THREE.Mesh>(null);
  const railPkt1 = useRef<THREE.Mesh>(null);
  const railPkt2 = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const burst = useRef(0);
  const lastTrigger = useRef(pulseTrigger);

  const skuOffsets = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        arr.push([x * 0.42, ((x + z + 4) % 3) * 0.3, z * 0.42]);
      }
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (pulseTrigger !== lastTrigger.current) {
      lastTrigger.current = pulseTrigger;
      burst.current = 1;
    }
    if (paused) return;

    const mult = 1 + burst.current * 2.5;
    timeRef.current += delta * 0.9 * mult;
    burst.current = Math.max(0, burst.current - delta * 0.85);
    const t = timeRef.current;

    if (dropGroup.current) {
      dropGroup.current.children.forEach((child, idx) => {
        const phase = (t * 0.65 + idx * 0.13) % 1;
        const [bx, , bz] = skuOffsets[idx];
        const squeeze = 1 - phase * 0.72;
        child.position.set(bx * squeeze, 1.35 - phase * 1.15, bz * squeeze);
        child.rotation.y = t + idx;
        child.scale.setScalar(1 - phase * 0.35);
      });
    }

    const pkts = [railPkt0.current, railPkt1.current, railPkt2.current];
    pkts.forEach((pkt, i) => {
      if (!pkt) return;
      const p = (t * 0.9 + i * 0.33) % 1;
      pkt.position.set(-1.15 + p * 2.3, -0.58, (i - 1) * 0.44);
    });
  });

  return (
    <group scale={scale}>
      <group ref={dropGroup}>
        {skuOffsets.map((_, idx) => (
          <mesh key={idx}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#1e293b' : '#172554'}
              emissive="#38bdf8"
              emissiveIntensity={0.7}
              metalness={0.7}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      <mesh position={[0, 0.18, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.92, 0.65, 4]} />
        <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.45} wireframe />
      </mesh>

      <mesh position={[0, -0.28, 0]}>
        <boxGeometry args={[1.4, 0.14, 1.25]} />
        <meshStandardMaterial color="#181b24" emissive="#3b82f6" emissiveIntensity={0.4} metalness={0.8} roughness={0.25} />
      </mesh>

      {[-0.44, 0, 0.44].map((z) => (
        <mesh key={z} position={[0, -0.66, z]}>
          <boxGeometry args={[2.3, 0.07, 0.14]} />
          <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.35} />
        </mesh>
      ))}
      <mesh ref={railPkt0}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={railPkt1}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshStandardMaterial color="#a7f3d0" emissive="#34d399" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={railPkt2}>
        <sphereGeometry args={[0.085, 12, 12]} />
        <meshStandardMaterial color="#c7d2fe" emissive="#818cf8" emissiveIntensity={1.8} />
      </mesh>
    </group>
  );
}

export function RefundLiveSimulation({ paused, pulseTrigger, scale = 1 }: SimulationProps) {
  const slowSeqPkt = useRef<THREE.Mesh>(null);
  const fastIdxPkt = useRef<THREE.Mesh>(null);
  const dupWebhook = useRef<THREE.Mesh>(null);
  const shieldMesh = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const dupTriggerPhase = useRef(0);
  const lastTrigger = useRef(pulseTrigger);

  useFrame((_, delta) => {
    if (pulseTrigger !== lastTrigger.current) {
      lastTrigger.current = pulseTrigger;
      dupTriggerPhase.current = 0.01;
    }
    if (paused) return;

    timeRef.current += delta;
    const t = timeRef.current;

    if (slowSeqPkt.current) slowSeqPkt.current.position.set(-1.35 + ((t * 0.32) % 1) * 2.7, -0.62, 0.72);
    if (fastIdxPkt.current) fastIdxPkt.current.position.set(-1.35 + ((t * 0.98) % 1) * 2.7, -0.62, 0.34);

    if (dupTriggerPhase.current > 0) {
      dupTriggerPhase.current += delta * 1.1;
      if (dupTriggerPhase.current >= 1) dupTriggerPhase.current = 0;
    }
    const bouncePhase = dupTriggerPhase.current > 0 ? dupTriggerPhase.current : (t * 0.55) % 1;
    if (dupWebhook.current) {
      if (bouncePhase < 0.45) {
        const u = bouncePhase / 0.45;
        dupWebhook.current.position.set(1.75 - u * 0.85, 0.3, -0.2);
      } else {
        const u = (bouncePhase - 0.45) / 0.55;
        dupWebhook.current.position.set(0.9 + u * 0.95, 0.3 + Math.sin(u * Math.PI) * 0.55, -0.2 + u * 0.35);
      }
    }
    if (shieldMesh.current) {
      const hit = bouncePhase >= 0.4 && bouncePhase <= 0.6;
      (shieldMesh.current.material as THREE.MeshStandardMaterial).emissiveIntensity = hit ? 1.8 : 0.55;
    }
  });

  const treeNodes: [number, number, number][] = [
    [-0.35, 1.15, -0.2],
    [-0.95, 0.5, -0.2],
    [0.25, 0.5, -0.2],
    [-1.25, -0.05, -0.2],
    [-0.65, -0.05, -0.2],
  ];

  return (
    <group scale={scale}>
      {treeNodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <octahedronGeometry args={[idx === 0 ? 0.24 : 0.16, 0]} />
          <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={idx === 0 ? 1.1 : 0.65} />
        </mesh>
      ))}
      <Line points={[treeNodes[0], treeNodes[1]]} color="#38bdf8" lineWidth={1.6} />
      <Line points={[treeNodes[0], treeNodes[2]]} color="#38bdf8" lineWidth={1.6} />
      <Line points={[treeNodes[1], treeNodes[3]]} color="#60a5fa" lineWidth={1.3} />
      <Line points={[treeNodes[1], treeNodes[4]]} color="#60a5fa" lineWidth={1.3} />

      <mesh ref={shieldMesh} position={[0.75, 0.3, -0.2]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.08, 24]} />
        <meshStandardMaterial color="#0f172a" emissive="#38bdf8" emissiveIntensity={0.6} transparent opacity={0.8} />
      </mesh>
      <mesh ref={dupWebhook}>
        <sphereGeometry args={[0.1, 14, 14]} />
        <meshStandardMaterial color="#fda4af" emissive="#f43f5e" emissiveIntensity={1.8} />
      </mesh>

      <mesh position={[0, -0.72, 0.72]}>
        <boxGeometry args={[2.75, 0.06, 0.14]} />
        <meshStandardMaterial color="#27272a" emissive="#f43f5e" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, -0.72, 0.34]}>
        <boxGeometry args={[2.75, 0.06, 0.14]} />
        <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.5} />
      </mesh>
      <mesh ref={slowSeqPkt}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color="#fda4af" emissive="#f43f5e" emissiveIntensity={1.6} />
      </mesh>
      <mesh ref={fastIdxPkt}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshStandardMaterial color="#bae6fd" emissive="#38bdf8" emissiveIntensity={2.0} />
      </mesh>
    </group>
  );
}

export function MedNetLiveSimulation({ paused, pulseTrigger, scale = 1 }: SimulationProps) {
  const radarArm = useRef<THREE.Group>(null);
  const reqAllowed = useRef<THREE.Mesh>(null);
  const reqRejected = useRef<THREE.Mesh>(null);
  const centerSlot = useRef<THREE.Mesh>(null);
  const ragToken = useRef<THREE.Mesh>(null);
  const timeRef = useRef(0);
  const manualCycle = useRef(0);
  const lastTrigger = useRef(pulseTrigger);

  const ragPath = useMemo(
    () => [
      new THREE.Vector3(-0.7, 0.78, -0.25),
      new THREE.Vector3(0, 1.38, -0.25),
      new THREE.Vector3(0.7, 0.78, -0.25),
      new THREE.Vector3(0, 0.85, 0.35),
    ],
    []
  );

  useFrame((_, delta) => {
    if (pulseTrigger !== lastTrigger.current) {
      lastTrigger.current = pulseTrigger;
      manualCycle.current = 0.01;
    }
    if (paused) return;

    timeRef.current += delta;
    const t = timeRef.current;

    if (radarArm.current) radarArm.current.rotation.y -= delta * 1.35;

    if (manualCycle.current > 0) {
      manualCycle.current += delta * 0.9;
      if (manualCycle.current >= 1) manualCycle.current = 0;
    }
    const p = manualCycle.current > 0 ? manualCycle.current : (t * 0.45) % 1;

    if (reqAllowed.current) {
      const a = Math.min(1, p * 2.2);
      reqAllowed.current.position.set(-1.35 + a * 1.35, -0.05, 0.95);
    }

    if (reqRejected.current) {
      if (p < 0.48) {
        const u = p / 0.48;
        reqRejected.current.position.set(1.4 - u * 1.12, -0.05, 0.95);
      } else {
        const u = (p - 0.48) / 0.52;
        reqRejected.current.position.set(0.28 + u * 1.15, -0.05 + Math.sin(u * Math.PI) * 0.65, 0.95 + u * 0.25);
      }
    }

    if (centerSlot.current) {
      const mat = centerSlot.current.material as THREE.MeshStandardMaterial;
      const collisionFlash = p >= 0.44 && p <= 0.62;
      mat.emissive.set(collisionFlash ? '#f43f5e' : '#10b981');
      mat.emissiveIntensity = collisionFlash ? 1.5 : 0.7;
    }

    if (ragToken.current) {
      const segProgress = (t * 0.85) % 3;
      const idx = Math.floor(segProgress);
      const frac = segProgress - idx;
      ragToken.current.position.lerpVectors(ragPath[idx], ragPath[(idx + 1) % ragPath.length], frac);
    }
  });

  return (
    <group scale={scale}>
      {[0.65, 1.05, 1.45].map((r) => (
        <mesh key={r} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, -0.1]}>
          <ringGeometry args={[r - 0.02, r, 56]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.42} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <group ref={radarArm} position={[0, -0.63, -0.1]}>
        <mesh position={[0.72, 0, 0]}>
          <boxGeometry args={[1.45, 0.02, 0.05]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.85} />
        </mesh>
      </group>
      {[
        [-0.75, -0.55, -0.45],
        [0.85, -0.55, -0.35],
        [-0.25, -0.55, 0.35],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <cylinderGeometry args={[0.06, 0.06, 0.22, 12]} />
          <meshStandardMaterial color="#34d399" emissive="#10b981" emissiveIntensity={1.2} />
        </mesh>
      ))}

      <mesh position={[-0.82, -0.15, 0.95]}>
        <boxGeometry args={[0.58, 0.18, 0.26]} />
        <meshStandardMaterial color="#181b24" emissive="#38bdf8" emissiveIntensity={0.35} />
      </mesh>
      <mesh ref={centerSlot} position={[0, -0.15, 0.95]}>
        <boxGeometry args={[0.58, 0.18, 0.26]} />
        <meshStandardMaterial color="#064e3b" emissive="#10b981" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.82, -0.15, 0.95]}>
        <boxGeometry args={[0.58, 0.18, 0.26]} />
        <meshStandardMaterial color="#181b24" emissive="#38bdf8" emissiveIntensity={0.35} />
      </mesh>

      <mesh ref={reqAllowed}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshStandardMaterial color="#6ee7b7" emissive="#10b981" emissiveIntensity={1.8} />
      </mesh>
      <mesh ref={reqRejected}>
        <sphereGeometry args={[0.095, 14, 14]} />
        <meshStandardMaterial color="#fda4af" emissive="#f43f5e" emissiveIntensity={2.0} />
      </mesh>

      {ragPath.map((pt, idx) => (
        <mesh key={idx} position={pt}>
          <dodecahedronGeometry args={[idx === 1 ? 0.22 : 0.15, 0]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive={idx === 1 ? '#38bdf8' : '#818cf8'}
            emissiveIntensity={0.9}
          />
        </mesh>
      ))}
      <Line points={[ragPath[0], ragPath[1], ragPath[2], ragPath[3], ragPath[0]]} color="#38bdf8" lineWidth={1.4} transparent opacity={0.65} />
      <mesh ref={ragToken}>
        <sphereGeometry args={[0.085, 14, 14]} />
        <meshStandardMaterial color="#ffffff" emissive="#38bdf8" emissiveIntensity={2.2} />
      </mesh>
    </group>
  );
}

export function renderRealisticJobSimulation(id: SystemId, props: SimulationProps) {
  switch (id) {
    case 'namy':
      return <NamyLiveSimulation {...props} />;
    case 'genzapp':
      return <GenZLiveSimulation {...props} />;
    case 'leopard':
      return <LeopardLiveSimulation {...props} />;
    case 'refund':
      return <RefundLiveSimulation {...props} />;
    case 'mednet':
      return <MedNetLiveSimulation {...props} />;
  }
}
