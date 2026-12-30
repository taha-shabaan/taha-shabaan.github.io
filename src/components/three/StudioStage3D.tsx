'use client';

import { Component, ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Pause, Play, RotateCcw, Zap } from 'lucide-react';
import { Locale, STAGE_SIMULATIONS, SystemId } from '@/data/portfolioData';
import { HeroKernelSculpture } from './HeroKernelSculpture';
import { renderRealisticJobSimulation } from './RealisticJobSimulations';

export type StudioStageTarget = 'hero' | SystemId | 'skills';

export interface StudioStage3DProps {
  activeTarget: StudioStageTarget;
  titleLabel: string;
  subtitleLabel: string;
  isBlueprintSynced?: boolean;
  locale: Locale;
  onQuickSelect?: (target: StudioStageTarget) => void;
}

const CAMERA_BY_TARGET: Record<StudioStageTarget, [number, number, number]> = {
  hero: [4.2, 2.7, 4.8],
  namy: [4.1, 3.0, 4.4],
  genzapp: [3.9, 2.7, 4.7],
  leopard: [4.1, 2.9, 4.3],
  refund: [4.0, 2.6, 4.6],
  mednet: [4.2, 3.0, 4.5],
  skills: [4.4, 2.9, 4.9],
};

function FallbackTopology2D({ titleLabel }: { titleLabel: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#09090B] p-8 text-center">
      <svg viewBox="0 0 320 220" className="h-52 w-72 opacity-90" aria-hidden="true">
        <circle cx="160" cy="110" r="78" fill="none" stroke="#27272A" strokeDasharray="4 4" />
        <circle cx="160" cy="110" r="46" fill="none" stroke="#38BDF8" strokeOpacity="0.6" />
        <polygon points="160,72 192,128 128,128" fill="none" stroke="#E4E4E7" strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx="160" cy="110" r="5" fill="#38BDF8" />
      </svg>
      <div className="mt-3 font-mono text-xs text-zinc-300">{titleLabel}</div>
      <div className="mt-1 font-mono text-[10px] text-zinc-500">2D Architecture Blueprint Fallback</div>
    </div>
  );
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function PrecisionCadPedestal({
  paused,
  isBlueprintSynced,
}: {
  paused: boolean;
  isBlueprintSynced: boolean;
}) {
  const outerHaloRef = useRef<THREE.Mesh>(null);
  const blueprintRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (paused) return;
    if (outerHaloRef.current) outerHaloRef.current.rotation.z += delta * 0.08;
    if (blueprintRingRef.current) blueprintRingRef.current.rotation.y -= delta * 0.25;
  });

  return (
    <group>
      <gridHelper args={[30, 30, '#27272a', '#141418']} position={[0, -1.55, 0]} />
      <mesh ref={outerHaloRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <ringGeometry args={[2.22, 2.26, 80]} />
        <meshBasicMaterial color="#3f3f46" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.48, 0]}>
        <ringGeometry args={[1.68, 1.73, 80]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.62} side={THREE.DoubleSide} />
      </mesh>
      {isBlueprintSynced && (
        <mesh ref={blueprintRingRef} rotation={[Math.PI / 2.6, 0.2, 0]} position={[0, 0.28, 0]}>
          <torusGeometry args={[2.35, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#3b82f6"
            emissiveIntensity={1.1}
            roughness={0.3}
            metalness={0.75}
          />
        </mesh>
      )}
      <Sparkles
        count={paused ? 10 : 28}
        scale={[8.5, 5, 8.5]}
        size={1.2}
        speed={paused ? 0 : 0.14}
        opacity={0.22}
        color="#7dd3fc"
      />
      <ContactShadows
        position={[0, -1.52, 0]}
        opacity={0.5}
        scale={9}
        blur={2.4}
        far={4}
        color="#000000"
      />
    </group>
  );
}

function SmoothStageControls({
  activeTarget,
  paused,
  resetSignal,
}: {
  activeTarget: StudioStageTarget;
  paused: boolean;
  resetSignal: number;
}) {
  const controlsRef = useRef<{ target: THREE.Vector3; update: () => void } | null>(null);
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_BY_TARGET.namy));
  const isTransitioning = useRef(false);

  useEffect(() => {
    const coords = CAMERA_BY_TARGET[activeTarget] ?? CAMERA_BY_TARGET.namy;
    desiredPos.current.set(coords[0], coords[1], coords[2]);
    isTransitioning.current = true;
  }, [activeTarget, resetSignal]);

  useFrame((_, delta) => {
    if (!isTransitioning.current) return;
    const t = 1 - Math.exp(-3.8 * delta);
    camera.position.lerp(desiredPos.current, t);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0.05, 0), t);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos.current) < 0.04) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef as never}
      enableZoom={false}
      enablePan={false}
      autoRotate={!paused}
      autoRotateSpeed={0.45}
      maxPolarAngle={Math.PI / 2 - 0.08}
      minPolarAngle={Math.PI / 5}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

const QUICK_SWITCH_TARGETS: { id: StudioStageTarget; label: string }[] = [
  { id: 'namy', label: 'Namy' },
  { id: 'genzapp', label: 'GenZ' },
  { id: 'leopard', label: 'Leopard' },
  { id: 'refund', label: 'Refund API' },
  { id: 'mednet', label: 'MedNet' },
];

export function StudioStage3D({
  activeTarget,
  titleLabel,
  subtitleLabel,
  isBlueprintSynced = false,
  locale,
  onQuickSelect,
}: StudioStage3DProps) {
  const [paused, setPaused] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [pulseTrigger, setPulseTrigger] = useState(0);
  const [burstBanner, setBurstBanner] = useState<string | null>(null);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [contextLost, setContextLost] = useState(false);

  const isSystem = activeTarget !== 'hero' && activeTarget !== 'skills';
  const activeSim = isSystem ? STAGE_SIMULATIONS[activeTarget] : null;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) setPaused(true);
    const handler = (e: MediaQueryListEvent) => setPaused(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    setPhaseIdx(0);
    setBurstBanner(null);
  }, [activeTarget]);

  useEffect(() => {
    if (paused || !activeSim) return;
    const timer = setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % activeSim.phases.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [paused, activeSim]);

  const handleSimulateTrigger = () => {
    if (!activeSim) return;
    setPaused(false);
    setPulseTrigger((n) => n + 1);
    const message = activeSim.burstMessage[locale];
    setBurstBanner(message);
    setTimeout(() => {
      setBurstBanner((curr) => (curr === message ? null : curr));
    }, 3200);
  };

  const fallback = <FallbackTopology2D titleLabel={titleLabel} />;

  return (
    <div
      dir="ltr"
      className="relative h-full w-full overflow-hidden bg-[#09090B]"
      aria-label="Interactive 3D Engineering Simulator"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 22%, rgba(56,189,248,0.11), transparent 46%), radial-gradient(circle at 25% 78%, rgba(99,102,241,0.10), transparent 50%)',
        }}
      />

      {contextLost ? (
        fallback
      ) : (
        <CanvasErrorBoundary fallback={fallback}>
          <Canvas
            camera={{ position: [4.1, 3.0, 4.4], fov: 40 }}
            dpr={[1, 2]}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => setContextLost(false);
              canvas.addEventListener('webglcontextlost', onLost, false);
              canvas.addEventListener('webglcontextrestored', onRestored, false);
            }}
          >
            <color attach="background" args={['#09090B']} />
            <fog attach="fog" args={['#09090B', 10.5, 24]} />

            <ambientLight intensity={0.58} />
            <directionalLight position={[6, 11, 6]} intensity={1.35} color="#f8fafc" />
            <pointLight position={[-5.5, 4.2, 3.2]} intensity={1.85} color="#6366f1" distance={16} />
            <pointLight position={[5.2, 3.4, -3.6]} intensity={2.15} color="#38bdf8" distance={16} />

            <PrecisionCadPedestal paused={paused} isBlueprintSynced={isBlueprintSynced} />

            <group position={[0, 0.12, 0]}>
              {activeTarget === 'hero' || activeTarget === 'skills' ? (
                <HeroKernelSculpture scale={1.32} />
              ) : (
                renderRealisticJobSimulation(activeTarget, {
                  paused,
                  pulseTrigger,
                  scale: 1.24,
                })
              )}
            </group>

            <SmoothStageControls
              activeTarget={activeTarget}
              paused={paused}
              resetSignal={resetSignal}
            />
          </Canvas>
        </CanvasErrorBoundary>
      )}

      {/* Top Stage HUD */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-start justify-between gap-2.5">
        <div className="rounded-xl border border-white/10 bg-[#111319]/92 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
            {isBlueprintSynced ? 'BLUEPRINT ARCHITECTURE SYNC' : 'LIVE 3D SYSTEM SIMULATION'}
          </div>
          <div className="mt-0.5 font-display text-sm font-semibold text-zinc-100">{titleLabel}</div>
          <div className="mt-0.5 font-mono text-[11px] text-zinc-400">{subtitleLabel}</div>
        </div>

        <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-white/10 bg-[#111319]/92 p-1 shadow-lg backdrop-blur-md">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            {paused ? <Play className="h-3 w-3 text-sky-400" /> : <Pause className="h-3 w-3 text-zinc-400" />}
            {paused ? 'Play' : 'Pause'}
          </button>
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            aria-label="Reset 3D camera"
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Bottom Interactive Dock (Cleanly positioned at bottom-5 in production — no prototype switcher bar!) */}
      <div className="pointer-events-none absolute inset-x-4 bottom-5 space-y-2.5">
        {activeSim && (
          <div
            dir={locale === 'ar' ? 'rtl' : 'ltr'}
            className={`pointer-events-auto rounded-xl border px-3.5 py-2.5 shadow-xl backdrop-blur-md transition ${
              burstBanner
                ? 'border-emerald-400/45 bg-emerald-950/75 text-emerald-100'
                : 'border-white/10 bg-[#111319]/92 text-zinc-200'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs">
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    burstBanner ? 'animate-ping bg-emerald-400' : 'bg-sky-400'
                  }`}
                />
                <span className={locale === 'ar' ? 'font-arabic text-xs' : 'font-mono text-[11px]'}>
                  {burstBanner ?? activeSim.phases[phaseIdx][locale]}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSimulateTrigger}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-200 ring-1 ring-sky-400/40 transition hover:bg-sky-500/30 hover:text-white"
              >
                <Zap className="h-3 w-3 text-sky-300" />
                {activeSim.triggerLabel[locale]}
              </button>
            </div>
          </div>
        )}

        {onQuickSelect && (
          <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#111319]/92 p-1 shadow-lg backdrop-blur-md">
              {QUICK_SWITCH_TARGETS.map((item) => {
                const active = activeTarget === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onQuickSelect(item.id)}
                    className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
                      active
                        ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="hidden rounded-lg border border-white/10 bg-[#111319]/85 px-2.5 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur sm:block">
              Drag to orbit 360°
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
