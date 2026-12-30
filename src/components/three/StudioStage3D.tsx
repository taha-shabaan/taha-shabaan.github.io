'use client';

import { Component, ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Hand, Lock, Pause, Play, RotateCcw, Zap } from 'lucide-react';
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
      <svg viewBox="0 0 320 220" className="h-44 w-64 opacity-90 sm:h-52 sm:w-72" aria-hidden="true">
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
  isCompact,
}: {
  paused: boolean;
  isBlueprintSynced: boolean;
  isCompact: boolean;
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
      <gridHelper args={[28, 28, '#27272a', '#141418']} position={[0, -1.55, 0]} />
      <mesh ref={outerHaloRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <ringGeometry args={[2.22, 2.26, 72]} />
        <meshBasicMaterial color="#3f3f46" transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.48, 0]}>
        <ringGeometry args={[1.68, 1.73, 72]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.62} side={THREE.DoubleSide} />
      </mesh>
      {isBlueprintSynced && (
        <mesh ref={blueprintRingRef} rotation={[Math.PI / 2.6, 0.2, 0]} position={[0, 0.28, 0]}>
          <torusGeometry args={[2.35, 0.018, 16, 80]} />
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
        count={paused ? 8 : isCompact ? 16 : 28}
        scale={[8.5, 5, 8.5]}
        size={1.2}
        speed={paused ? 0 : 0.14}
        opacity={0.22}
        color="#7dd3fc"
      />
      {/* Skip heavier ContactShadows render target on compact mobile GPUs */}
      {!isCompact && (
        <ContactShadows
          position={[0, -1.52, 0]}
          opacity={0.5}
          scale={9}
          blur={2.4}
          far={4}
          color="#000000"
        />
      )}
    </group>
  );
}

/** Dynamically adjusts camera FOV on narrow containers + smoothly eases between targets */
function ResponsiveStageControls({
  activeTarget,
  paused,
  resetSignal,
  controlsEnabled,
}: {
  activeTarget: StudioStageTarget;
  paused: boolean;
  resetSignal: number;
  controlsEnabled: boolean;
}) {
  const controlsRef = useRef<{ target: THREE.Vector3; update: () => void } | null>(null);
  const { camera, size } = useThree();
  const desiredPos = useRef(new THREE.Vector3(...CAMERA_BY_TARGET.namy));
  const isTransitioning = useRef(false);

  // Widen FOV cleanly when viewport aspect is narrow/portrait so sculptures never clip
  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      const aspect = size.width / Math.max(size.height, 1);
      const targetFov = aspect < 0.85 ? 50 : aspect < 1.15 ? 45 : 40;
      if (Math.abs(camera.fov - targetFov) > 0.5) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }
    }
  }, [camera, size.width, size.height]);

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
      enabled={controlsEnabled}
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
  const [isCompact, setIsCompact] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [touchOrbitUnlocked, setTouchOrbitUnlocked] = useState(false);

  const isSystem = activeTarget !== 'hero' && activeTarget !== 'skills';
  const activeSim = isSystem ? STAGE_SIMULATIONS[activeTarget] : null;
  const isAr = locale === 'ar';

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMq.matches) setPaused(true);
    const onReduced = (e: MediaQueryListEvent) => setPaused(e.matches);
    reducedMq.addEventListener('change', onReduced);

    const compactMq = window.matchMedia('(max-width: 1023px)');
    const touchMq = window.matchMedia('(pointer: coarse)');
    setIsCompact(compactMq.matches);
    setIsTouchDevice(touchMq.matches);

    const onCompact = (e: MediaQueryListEvent) => setIsCompact(e.matches);
    const onTouch = (e: MediaQueryListEvent) => setIsTouchDevice(e.matches);
    compactMq.addEventListener('change', onCompact);
    touchMq.addEventListener('change', onTouch);

    return () => {
      reducedMq.removeEventListener('change', onReduced);
      compactMq.removeEventListener('change', onCompact);
      touchMq.removeEventListener('change', onTouch);
    };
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

  const controlsEnabled = !isTouchDevice || touchOrbitUnlocked;
  const fallback = <FallbackTopology2D titleLabel={titleLabel} />;

  return (
    <div
      dir="ltr"
      className="flex h-full w-full flex-col bg-[#09090B] lg:relative"
      aria-label="Interactive 3D Engineering Simulator"
    >
      {/* 3D Canvas Stage Area — unobstructed on Mobile/iPad, full-bleed on Laptop/PC */}
      <div
        className={`relative h-[320px] w-full overflow-hidden sm:h-[400px] lg:h-full ${
          controlsEnabled ? 'touch-none' : 'touch-pan-y'
        }`}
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
              camera={{ position: [4.1, 3.0, 4.4], fov: 42 }}
              dpr={isCompact ? [1, 1.5] : [1, 2]}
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

              <PrecisionCadPedestal
                paused={paused}
                isBlueprintSynced={isBlueprintSynced}
                isCompact={isCompact}
              />

              <group position={[0, 0.12, 0]}>
                {activeTarget === 'hero' || activeTarget === 'skills' ? (
                  <HeroKernelSculpture scale={isCompact ? 1.15 : 1.3} />
                ) : (
                  renderRealisticJobSimulation(activeTarget, {
                    paused,
                    pulseTrigger,
                    scale: isCompact ? 1.08 : 1.22,
                  })
                )}
              </group>

              <ResponsiveStageControls
                activeTarget={activeTarget}
                paused={paused}
                resetSignal={resetSignal}
                controlsEnabled={controlsEnabled}
              />
            </Canvas>
          </CanvasErrorBoundary>
        )}

        {/* Top Stage HUD: Compact on Mobile, Full on Desktop */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
          <div className="max-w-[65%] rounded-xl border border-white/10 bg-[#111319]/92 px-3 py-2 shadow-lg backdrop-blur-md sm:max-w-none sm:px-3.5 sm:py-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-zinc-400 sm:text-[10px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
              <span className="truncate">
                {isBlueprintSynced ? 'BLUEPRINT SYNC' : 'LIVE 3D SIMULATION'}
              </span>
            </div>
            <div className="mt-0.5 truncate font-display text-xs font-semibold text-zinc-100 sm:text-sm">
              {titleLabel}
            </div>
            <div className="hidden truncate font-mono text-[11px] text-zinc-400 sm:block">
              {subtitleLabel}
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-white/10 bg-[#111319]/92 p-1 shadow-lg backdrop-blur-md">
            {isTouchDevice && (
              <button
                type="button"
                onClick={() => setTouchOrbitUnlocked((v) => !v)}
                aria-label={touchOrbitUnlocked ? 'Lock 3D orbit for page scrolling' : 'Unlock 3D touch orbit'}
                className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10px] transition sm:px-2.5 sm:text-[11px] ${
                  touchOrbitUnlocked
                    ? 'bg-sky-500/25 text-sky-200 ring-1 ring-sky-400/40'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {touchOrbitUnlocked ? <Lock className="h-3 w-3" /> : <Hand className="h-3 w-3 text-sky-400" />}
                <span>{touchOrbitUnlocked ? (isAr ? 'قفل' : 'Lock') : (isAr ? 'تدوير' : 'Orbit')}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10px] text-zinc-300 transition hover:bg-white/5 hover:text-white sm:px-2.5 sm:text-[11px]"
            >
              {paused ? <Play className="h-3 w-3 text-sky-400" /> : <Pause className="h-3 w-3 text-zinc-400" />}
              <span className="hidden sm:inline">{paused ? 'Play' : 'Pause'}</span>
            </button>
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              aria-label="Reset 3D camera"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 font-mono text-[10px] text-zinc-300 transition hover:bg-white/5 hover:text-white sm:px-2.5 sm:text-[11px]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Telemetry Ticker + Edge-Case Trigger + Quick Switcher:
          - Docked cleanly BELOW canvas on Mobile & Portrait iPad (<1024px) so ZERO overlap occurs!
          - Overlaid neatly at bottom of canvas on Laptop/PC (>=1024px) */}
      <div className="space-y-2.5 border-t border-white/[0.08] bg-[#0c0e14] p-3.5 sm:p-4 lg:pointer-events-none lg:absolute lg:inset-x-4 lg:bottom-4 lg:border-t-0 lg:bg-transparent lg:p-0">
        {activeSim && (
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            className={`lg:pointer-events-auto rounded-xl border px-3.5 py-2.5 shadow-xl backdrop-blur-md transition ${
              burstBanner
                ? 'border-emerald-400/45 bg-emerald-950/75 text-emerald-100'
                : 'border-white/10 bg-[#111319]/95 text-zinc-200'
            }`}
          >
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2 text-xs sm:items-center">
                <span
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full sm:mt-0 ${
                    burstBanner ? 'animate-ping bg-emerald-400' : 'bg-sky-400'
                  }`}
                />
                <span className={isAr ? 'font-arabic text-xs leading-relaxed' : 'font-mono text-[11px] leading-relaxed'}>
                  {burstBanner ?? activeSim.phases[phaseIdx][locale]}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSimulateTrigger}
                className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-sky-500/20 px-3 py-1.5 font-mono text-[11px] font-semibold text-sky-200 ring-1 ring-sky-400/40 transition hover:bg-sky-500/30 hover:text-white"
              >
                <Zap className="h-3.5 w-3.5 text-sky-300" />
                {activeSim.triggerLabel[locale]}
              </button>
            </div>
          </div>
        )}

        {onQuickSelect && (
          <div className="lg:pointer-events-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex w-full gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#111319]/95 p-1 shadow-lg backdrop-blur-md lg:w-auto">
              {QUICK_SWITCH_TARGETS.map((item) => {
                const active = activeTarget === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onQuickSelect(item.id)}
                    className={`min-h-[34px] shrink-0 rounded-lg px-2.5 py-1 font-mono text-[11px] transition ${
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
            <div className="hidden rounded-lg border border-white/10 bg-[#111319]/85 px-2.5 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur xl:block">
              Drag to orbit 360°
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
