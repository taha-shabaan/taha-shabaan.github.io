'use client';

import { useState } from 'react';
import { Film, Image as ImageIcon, Maximize2, Play } from 'lucide-react';
import { Locale, STUDIO_COPY } from '@/data/portfolioData';
import { SpotlightCard } from '@/components/SpotlightCard';

interface HeroMediaCardProps {
  locale: Locale;
  onExpandTheater: () => void;
}

/**
 * Hero Portrait & Inline Play-in-Place Video CV Card:
 * - Default: crisp 16:9 tah2.jpg cover with face-safe CTA below on <640px and bottom overlay on >=640px
 * - Active: plays taha-video-cv.mp4 inline with sound + compact bar ("Expand Theater" & "Back to Portrait")
 */
export function HeroMediaCard({ locale, onExpandTheater }: HeroMediaCardProps) {
  const [playingInline, setPlayingInline] = useState(false);
  const isAr = locale === 'ar';
  const t = (text: { en: string; ar: string }) => text[locale];

  const handleExpand = () => {
    setPlayingInline(false);
    onExpandTheater();
  };

  return (
    <SpotlightCard className="eng-card eng-card-active group overflow-hidden rounded-2xl p-2 sm:p-2.5">
      {playingInline ? (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#09090B]">
          {/* Compact Inline Player Control Bar */}
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#111319] px-3 py-2 sm:px-3.5"
          >
            <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-200">
              <Film className="h-3.5 w-3.5 shrink-0 text-sky-400" />
              <span>{isAr ? 'الفيديو التعريفي (2:47)' : 'Video CV (2:47)'}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleExpand}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
              >
                <Maximize2 className="h-3 w-3 text-sky-400" />
                <span>{isAr ? 'تكبير العرض' : 'Expand Theater'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPlayingInline(false)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-white/25 hover:text-white"
              >
                <ImageIcon className="h-3 w-3 text-zinc-400" />
                <span>{isAr ? 'العودة للصورة' : 'Back to Portrait'}</span>
              </button>
            </div>
          </div>

          <div dir="ltr" className="relative aspect-video w-full bg-black">
            <video
              src="/media/taha-video-cv.mp4"
              poster="/media/taha-portrait.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
            >
              Your browser does not support HTML5 video playback.
            </video>
          </div>
        </div>
      ) : (
        <>
          <div className="relative aspect-video overflow-hidden rounded-xl bg-zinc-950">
            <img
              src="/media/taha-portrait.jpg"
              alt={isAr ? 'صورة طه شعبان' : 'Taha Shabaan — AI Software Engineer'}
              className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"
            />

            {/* Bottom overlay only on >=sm so small phone screens never cover Taha's face */}
            <div className="hidden bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/20 to-transparent sm:absolute sm:inset-0 sm:block" />

            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className="hidden sm:absolute sm:inset-x-5 sm:bottom-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between sm:gap-3"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                  {t(STUDIO_COPY.portraitCaption)}
                </div>
                <div className="mt-0.5 font-display text-lg font-semibold text-white">
                  {t(STUDIO_COPY.name)}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPlayingInline(true)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-xl transition hover:bg-zinc-200"
              >
                <Play className="h-3.5 w-3.5 fill-zinc-950" />
                {t(STUDIO_COPY.watchVideoCta)}
              </button>
            </div>
          </div>

          {/* Clean below-image Video CV Bar on Small Phones (<640px) */}
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            className="flex flex-wrap items-center justify-between gap-3 px-2.5 pb-1.5 pt-3 sm:hidden"
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                {t(STUDIO_COPY.portraitCaption)}
              </div>
              <div className="font-display text-base font-semibold text-white">
                {t(STUDIO_COPY.name)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPlayingInline(true)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-md transition hover:bg-zinc-200"
            >
              <Play className="h-3.5 w-3.5 fill-zinc-950" />
              {t(STUDIO_COPY.watchVideoCta)}
            </button>
          </div>
        </>
      )}
    </SpotlightCard>
  );
}
