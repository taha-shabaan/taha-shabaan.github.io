'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Box } from 'lucide-react';
import { STUDIO_COPY } from '@/data/portfolioData';
import type { StudioStage3DProps } from './StudioStage3D';

const StudioStage3D = dynamic(
  () => import('./StudioStage3D').then((mod) => mod.StudioStage3D),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full min-h-[320px] w-full flex-col items-center justify-center bg-[#09090B] p-8 text-center"
      >
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-800 border-t-sky-400 motion-reduce:animate-none" />
        <div className="mt-4 font-mono text-xs text-zinc-400">
          Initializing 3D Architecture View…
        </div>
      </div>
    ),
  }
);

export interface StudioStageLoaderProps extends StudioStage3DProps {
  forceMount?: boolean;
}

/**
 * Responsive lazy WebGL loader:
 * - Desktop (>=1024px): mounts immediately in the sticky right column
 * - Mobile/Portrait iPad (<1024px): shows lightweight tap-to-load card until requested
 *   so phones don't eagerly download Three.js or boot WebGL before reading Experience
 */
export function StudioStageLoader({ forceMount = false, ...props }: StudioStageLoaderProps) {
  const [mounted, setMounted] = useState(false);
  const isAr = props.locale === 'ar';
  const t = (text: { en: string; ar: string }) => text[props.locale];

  useEffect(() => {
    if (forceMount) {
      setMounted(true);
      return;
    }
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    if (desktopMq.matches) setMounted(true);
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setMounted(true);
    };
    desktopMq.addEventListener('change', onDesktop);
    return () => desktopMq.removeEventListener('change', onDesktop);
  }, [forceMount]);

  if (!mounted) {
    return (
      <div
        dir={isAr ? 'rtl' : 'ltr'}
        className="flex flex-col items-start justify-between gap-4 bg-[#0c0e14] px-4 py-8 sm:px-8"
      >
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-400">
            <Box className="h-4 w-4" aria-hidden="true" />
            <span>{t(STUDIO_COPY.stageUi.tapToLoadTitle)}</span>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
            {t(STUDIO_COPY.stageUi.tapToLoadSub)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMounted(true)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          <Box className="h-4 w-4" aria-hidden="true" />
          <span>{t(STUDIO_COPY.stageUi.tapToLoadBtn)}</span>
        </button>
      </div>
    );
  }

  return <StudioStage3D {...props} />;
}
