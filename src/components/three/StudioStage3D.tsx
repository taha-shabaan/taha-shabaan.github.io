'use client';

import { Component, MutableRefObject, ReactNode, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Hand, Lock, Pause, Play, RefreshCw, RotateCcw, Zap } from 'lucide-react';
import {
  AuditEventSpec,
  Locale,
  STAGE_METADATA,
  STAGE_SIMULATIONS,
  StageNodeCallout,
  STUDIO_COPY,
  SystemId,
} from '@/data/portfolioData';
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

function FallbackTopology2D({
  activeTarget,
  titleLabel,
  locale,
  onRetry,
}: {
  activeTarget: StudioStageTarget;
  titleLabel: string;
  locale: Locale;
  onRetry: () => void;
}) {
  const isSystem = activeTarget !== 'hero' && activeTarget !== 'skills';
  const legend = isSystem ? STAGE_METADATA[activeTarget].legend : [];
  const t = (text: { en: string; ar: string }) => text[locale];

  return (
    <div
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className="flex h-full w-full flex-col items-center justify-center bg-[#09090B] p-6 text-center"
    >
      <svg viewBox="0 0 320 180" className="h-36 w-60 opacity-90 sm:h-44 sm:w-72" aria-hidden="true">
        <rect x="24" y="24" width="272" height="132" rx="12" fill="#111319" stroke="#27272a" />
        <line x1="90" y1="90" x2="230" y2="90" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="2" />
        <circle cx="90" cy="90" r="18" fill="#09090b" stroke="#38bdf8" strokeWidth="1.5" />
        <circle cx="160" cy="90" r="22" fill="#09090b" stroke="#34d399" strokeWidth="1.5" />
        <circle cx="230" cy="90" r="18" fill="#09090b" stroke="#f59e0b" strokeWidth="1.5" />
      </svg>
      <div className="mt-3 font-display text-sm font-semibold text-zinc-100">{titleLabel}</div>
      <div className="mt-1 font-mono text-xs text-zinc-400">{t(STUDIO_COPY.stageUi.fallbackSub)}</div>
      {legend.length > 0 && (
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {legend.map((item) => (
            <span
              key={item.label.en}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#111319] px-2.5 py-1 font-mono text-xs text-zinc-200"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              {t(item.label)}
            </span>
          ))}
        </div>
      )}
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#111319] px-4 py-2 font-mono text-xs font-medium text-zinc-100 transition hover:border-sky-400/50 hover:text-white"
      >
        <RefreshCw className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
        {t(STUDIO_COPY.stageUi.retry3d)}
      </button>
    </div>
  );
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode; resetKey: number },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps: { resetKey: number }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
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
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      {isBlueprintSynced && (
        <mesh ref={blueprintRingRef} rotation={[Math.PI / 2.6, 0.2, 0]} position={[0, 0.28, 0]}>
          <torusGeometry args={[2.35, 0.018, 16, 80]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.65}
            roughness={0.35}
            metalness={0.7}
          />
        </mesh>
      )}
      {!isCompact && (
        <ContactShadows
          position={[0, -1.52, 0]}
          opacity={0.45}
          scale={9}
          blur={2.4}
          far={4}
          color="#000000"
        />
      )}
    </group>
  );
}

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
    const step = 1 - Math.exp(-3.8 * delta);
    camera.position.lerp(desiredPos.current, step);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(new THREE.Vector3(0, 0.05, 0), step);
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
      autoRotateSpeed={0.4}
      maxPolarAngle={Math.PI / 2 - 0.08}
      minPolarAngle={Math.PI / 5}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

function CalloutProjector({
  callouts,
  elRefs,
}: {
  callouts: StageNodeCallout[];
  elRefs: MutableRefObject<(HTMLDivElement | null)[]>;
}) {
  const { camera, size } = useThree();
  const vec = useRef(new THREE.Vector3());

  useFrame(() => {
    for (let i = 0; i < callouts.length; i++) {
      const el = elRefs.current[i];
      if (!el) continue;
      const [x, y, z] = callouts[i].position;
      vec.current.set(x, y + 0.12, z).project(camera);
      const visible = vec.current.z < 1;
      if (!visible) {
        el.style.opacity = '0';
        continue;
      }
      const px = (vec.current.x * 0.5 + 0.5) * size.width;
      const py = (-vec.current.y * 0.5 + 0.5) * size.height;
      el.style.opacity = '1';
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
    }
  });

  return null;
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
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [pulseTrigger, setPulseTrigger] = useState(0);
  const [burstBanner, setBurstBanner] = useState<string | null>(null);
  const [visibleAuditCount, setVisibleAuditCount] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [contextLost, setContextLost] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [touchOrbitUnlocked, setTouchOrbitUnlocked] = useState(false);

  const burstTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const auditTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const canvasCleanupRef = useRef<(() => void) | null>(null);
  const calloutElsRef = useRef<(HTMLDivElement | null)[]>([]);

  const isSystem = activeTarget !== 'hero' && activeTarget !== 'skills';
  const activeSim = isSystem ? STAGE_SIMULATIONS[activeTarget] : null;
  const activeMeta = isSystem ? STAGE_METADATA[activeTarget] : null;
  const isAr = locale === 'ar';
  const t = (text: { en: string; ar: string }) => text[locale];

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(reducedMq.matches);
    if (reducedMq.matches) setPaused(true);
    const onReduced = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      setPaused(e.matches);
    };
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
      if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
      auditTimersRef.current.forEach((id) => clearTimeout(id));
      auditTimersRef.current = [];
      canvasCleanupRef.current?.();
    };
  }, []);

  useEffect(() => {
    setPhaseIdx(0);
    setBurstBanner(null);
    setVisibleAuditCount(0);
    if (burstTimeoutRef.current) {
      clearTimeout(burstTimeoutRef.current);
      burstTimeoutRef.current = null;
    }
    auditTimersRef.current.forEach((id) => clearTimeout(id));
    auditTimersRef.current = [];
  }, [activeTarget]);

  useEffect(() => {
    if (paused || !activeSim) return;
    const timer = setInterval(() => {
      setPhaseIdx((prev) => (prev + 1) % activeSim.phases.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, activeSim]);

  const handleSimulateTrigger = () => {
    if (!activeSim) return;
    if (!prefersReducedMotion) setPaused(false);
    setPulseTrigger((n) => n + 1);
    const message = activeSim.burstMessage[locale];
    setBurstBanner(message);
    if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    auditTimersRef.current.forEach((id) => clearTimeout(id));
    auditTimersRef.current = [];

    if (prefersReducedMotion) {
      setVisibleAuditCount(activeSim.auditEvents.length);
    } else {
      setVisibleAuditCount(1);
      activeSim.auditEvents.slice(1).forEach((_, idx) => {
        const timer = setTimeout(() => {
          setVisibleAuditCount(idx + 2);
        }, (idx + 1) * 320);
        auditTimersRef.current.push(timer);
      });
    }

    burstTimeoutRef.current = setTimeout(() => {
      setBurstBanner((curr) => (curr === message ? null : curr));
      burstTimeoutRef.current = null;
    }, 5200);
  };

  const auditLevelTone = (level: AuditEventSpec['level']) => {
    switch (level) {
      case 'ok':
        return 'text-emerald-300';
      case 'warn':
        return 'text-amber-300';
      case 'guard':
        return 'text-rose-300';
      default:
        return 'text-sky-300';
    }
  };

  const handleRetry3D = () => {
    setContextLost(false);
    setCanvasKey((k) => k + 1);
  };

  const controlsEnabled = !isTouchDevice || touchOrbitUnlocked;
  const fallback = (
    <FallbackTopology2D
      activeTarget={activeTarget}
      titleLabel={titleLabel}
      locale={locale}
      onRetry={handleRetry3D}
    />
  );

  return (
    <div
      dir="ltr"
      className="flex h-full w-full flex-col bg-[#09090B] lg:relative"
      aria-label={t(STUDIO_COPY.stageUi.ariaLabel)}
    >
      {/* 3D Canvas Stage Area */}
      <div
        className={`relative h-[320px] w-full overflow-hidden sm:h-[400px] lg:h-full ${
          controlsEnabled ? 'touch-none' : 'touch-pan-y'
        }`}
      >
        {contextLost ? (
          fallback
        ) : (
          <CanvasErrorBoundary fallback={fallback} resetKey={canvasKey}>
            <Canvas
              key={canvasKey}
              camera={{ position: [4.1, 3.0, 4.4], fov: 42 }}
              dpr={isCompact ? [1, 1.5] : [1, 2]}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => {
                canvasCleanupRef.current?.();
                const canvas = gl.domElement;
                const onLost = (e: Event) => {
                  e.preventDefault();
                  setContextLost(true);
                };
                const onRestored = () => setContextLost(false);
                canvas.addEventListener('webglcontextlost', onLost, false);
                canvas.addEventListener('webglcontextrestored', onRestored, false);
                canvasCleanupRef.current = () => {
                  canvas.removeEventListener('webglcontextlost', onLost, false);
                  canvas.removeEventListener('webglcontextrestored', onRestored, false);
                };
              }}
            >
              <color attach="background" args={['#09090B']} />
              <fog attach="fog" args={['#09090B', 10.5, 24]} />

              <ambientLight intensity={0.6} />
              <directionalLight position={[6, 11, 6]} intensity={1.3} color="#f8fafc" />
              <pointLight position={[-5.5, 4.2, 3.2]} intensity={1.4} color="#94a3b8" distance={16} />
              <pointLight position={[5.2, 3.4, -3.6]} intensity={1.8} color="#38bdf8" distance={16} />

              <PrecisionCadPedestal
                paused={paused}
                isBlueprintSynced={isBlueprintSynced}
                isCompact={isCompact}
              />

              <group position={[0, 0.12, 0]}>
                {activeTarget === 'hero' || activeTarget === 'skills' ? (
                  <HeroKernelSculpture scale={isCompact ? 1.1 : 1.25} paused={paused} />
                ) : (
                  renderRealisticJobSimulation(activeTarget, {
                    paused,
                    pulseTrigger,
                    scale: isCompact ? 1.05 : 1.2,
                  })
                )}
              </group>

              {!isCompact && activeMeta && (
                <CalloutProjector callouts={activeMeta.nodeCallouts} elRefs={calloutElsRef} />
              )}

              <ResponsiveStageControls
                activeTarget={activeTarget}
                paused={paused}
                resetSignal={resetSignal}
                controlsEnabled={controlsEnabled}
              />
            </Canvas>
          </CanvasErrorBoundary>
        )}

        {/* React-19 Safe 2D-Projected Floating 3D Architecture Node Callouts (Tablet/Desktop) */}
        {!contextLost && !isCompact && activeMeta && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {activeMeta.nodeCallouts.map((callout, idx) => (
              <div
                key={`${activeTarget}-${callout.label.en}`}
                ref={(el) => {
                  calloutElsRef.current[idx] = el;
                }}
                dir={isAr ? 'rtl' : 'ltr'}
                style={{ opacity: 0, willChange: 'transform' }}
                className="absolute left-0 top-0 inline-flex select-none items-center gap-1.5 whitespace-nowrap rounded-md border border-white/15 bg-[#111319]/92 px-2 py-1 font-mono text-xs text-zinc-100 backdrop-blur-sm"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: callout.color }}
                />
                <span>{t(callout.label)}</span>
              </div>
            ))}
          </div>
        )}

        {/* Top Stage HUD: constrained width prevents overflow on narrow viewports */}
        <div
          dir={isAr ? 'rtl' : 'ltr'}
          className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2 sm:inset-x-4 sm:top-4"
        >
          <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#111319]/95 px-3 py-2 backdrop-blur-md sm:max-w-[68%] sm:px-3.5 sm:py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs leading-none text-zinc-400">
              <span className="h-1.5 w-1.5 shrink-0 -translate-y-[0.5px] rounded-full bg-sky-400" />
              <span className="truncate">
                {isBlueprintSynced ? t(STUDIO_COPY.stageUi.blueprintLabel) : t(STUDIO_COPY.stageUi.liveLabel)}
              </span>
            </div>
            <div className="mt-1 truncate font-display text-sm font-semibold text-zinc-100">
              {titleLabel}
            </div>
            <div className="hidden truncate font-mono text-xs text-zinc-400 sm:block">
              {subtitleLabel}
            </div>
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-1 rounded-xl border border-white/10 bg-[#111319]/95 p-1 backdrop-blur-md">
            {isTouchDevice && (
              <button
                type="button"
                onClick={() => setTouchOrbitUnlocked((v) => !v)}
                aria-pressed={touchOrbitUnlocked}
                aria-label={
                  touchOrbitUnlocked
                    ? isAr
                      ? 'قفل التدوير لتمرير الصفحة'
                      : 'Lock 3D orbit for page scrolling'
                    : isAr
                      ? 'فتح التدوير باللمس'
                      : 'Unlock 3D touch orbit'
                }
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs transition md:min-h-[36px] ${
                  touchOrbitUnlocked
                    ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {touchOrbitUnlocked ? (
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Hand className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                )}
                <span>{touchOrbitUnlocked ? t(STUDIO_COPY.stageUi.lock) : t(STUDIO_COPY.stageUi.orbit)}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={
                paused
                  ? isAr
                    ? 'تشغيل الحركة ثلاثية الأبعاد'
                    : 'Resume 3D animation'
                  : isAr
                    ? 'إيقاف الحركة ثلاثية الأبعاد'
                    : 'Pause 3D animation'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs text-zinc-300 transition hover:bg-white/5 hover:text-white md:min-h-[36px] md:min-w-0"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {paused ? t(STUDIO_COPY.stageUi.play) : t(STUDIO_COPY.stageUi.pause)}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              aria-label={isAr ? 'إعادة ضبط الكاميرا ثلاثية الأبعاد' : 'Reset 3D camera'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs text-zinc-300 transition hover:bg-white/5 hover:text-white md:min-h-[36px] md:min-w-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t(STUDIO_COPY.stageUi.reset)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Dock: Node Legend + Step-Controllable Telemetry + Quick Switcher */}
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className="space-y-2.5 border-t border-white/[0.08] bg-[#0c0e14] p-3.5 sm:p-4 lg:pointer-events-none lg:absolute lg:inset-x-4 lg:bottom-4 lg:border-t-0 lg:bg-transparent lg:p-0"
      >
        {/* Labeled Architecture Node Legend */}
        {activeMeta && activeMeta.legend.length > 0 && (
          <div className="lg:pointer-events-auto flex flex-wrap items-center gap-2">
            {activeMeta.legend.map((entry) => (
              <span
                key={entry.label.en}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#111319]/95 px-2.5 py-1 font-mono text-xs text-zinc-200"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
                <span>{t(entry.label)}</span>
              </span>
            ))}
          </div>
        )}

        {activeSim && (
          <div
            className={`lg:pointer-events-auto rounded-xl border px-3.5 py-3 backdrop-blur-md transition ${
              burstBanner
                ? 'border-emerald-400/45 bg-emerald-950/80 text-emerald-100'
                : 'border-white/10 bg-[#111319]/95 text-zinc-200'
            }`}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-2">
                {/* Clickable Phase Steppers (work even when paused) */}
                <div className="flex items-center gap-1.5">
                  {activeSim.phases.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setBurstBanner(null);
                        setPhaseIdx(idx);
                      }}
                      aria-pressed={!burstBanner && phaseIdx === idx}
                      className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border px-2 font-mono text-xs tabular-nums transition md:min-h-[28px] md:min-w-[32px] ${
                        !burstBanner && phaseIdx === idx
                          ? 'border-sky-400/50 bg-sky-500/20 text-sky-200'
                          : 'border-white/10 bg-[#09090B] text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      {idx + 1}/3
                    </button>
                  ))}
                </div>

                <div role="status" aria-live="polite" className="text-xs leading-relaxed text-zinc-200">
                  {burstBanner ?? activeSim.phases[phaseIdx][locale]}
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulateTrigger}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-sky-200 transition hover:bg-sky-500/25 hover:text-white"
              >
                <Zap className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                <span>{activeSim.triggerLabel[locale]}</span>
              </button>
            </div>

            {/* Live Transaction / Event Audit Log (streams when simulation fires) */}
            {visibleAuditCount > 0 && (
              <div
                role="log"
                aria-live="polite"
                aria-label={isAr ? 'سجل أحداث المحاكاة' : 'Simulation transaction audit log'}
                className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 font-mono text-xs"
              >
                {activeSim.auditEvents.slice(0, visibleAuditCount).map((ev) => (
                  <div
                    key={ev.code}
                    className="panel-enter flex items-baseline justify-between gap-2 text-zinc-200"
                  >
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span dir="ltr" className={`shrink-0 font-semibold ${auditLevelTone(ev.level)}`}>
                        [{ev.code}]
                      </span>
                      <span className="truncate text-zinc-300">{t(ev.message)}</span>
                    </div>
                    <span dir="ltr" className="shrink-0 tabular-nums text-zinc-400">
                      {ev.latency}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {onQuickSelect && (
          <div className="lg:pointer-events-auto flex flex-wrap items-center justify-between gap-2">
            <div
              dir="ltr"
              className="flex w-full gap-1 overflow-x-auto rounded-xl border border-white/10 bg-[#111319]/95 p-1 lg:w-auto"
            >
              {QUICK_SWITCH_TARGETS.map((item) => {
                const active = activeTarget === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onQuickSelect(item.id)}
                    className={`min-h-[44px] shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs transition md:min-h-[36px] ${
                      active
                        ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/40'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            {!isTouchDevice && (
              <div className="hidden rounded-lg border border-white/10 bg-[#111319]/90 px-2.5 py-1.5 font-mono text-xs text-zinc-400 lg:block">
                {t(STUDIO_COPY.stageUi.dragHint)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
