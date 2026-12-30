'use client';

import dynamic from 'next/dynamic';
import type { StudioStage3DProps } from './StudioStage3D';

const StudioStage3D = dynamic(
  () => import('./StudioStage3D').then((mod) => mod.StudioStage3D),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Loading 3D engineering simulator"
        className="flex h-full w-full flex-col items-center justify-center bg-[#09090B] p-8 text-center"
      >
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-zinc-800 border-t-sky-400" />
        <div className="mt-4 font-mono text-xs text-zinc-400">
          Initializing 3D Engineering Simulator…
        </div>
      </div>
    ),
  }
);

export function StudioStageLoader(props: StudioStage3DProps) {
  return <StudioStage3D {...props} />;
}
