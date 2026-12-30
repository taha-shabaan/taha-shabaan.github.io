'use client';

import { RefObject, useEffect, useRef, useState } from 'react';
import { ChevronDown, FileText, Film, Image as ImageIcon, Maximize2, Play } from 'lucide-react';
import { Locale, STUDIO_COPY, VIDEO_TRANSCRIPT_CHAPTERS } from '@/data/portfolioData';

interface HeroMediaCardProps {
  locale: Locale;
  initialTime?: number;
  onExpandTheater: (currentTime: number) => void;
  restoreFocusRef?: RefObject<HTMLButtonElement | null>;
}

/**
 * Hero Portrait & Play-in-Place Video CV Card:
 * - Default: crisp 16:9 portrait with face-safe CTA flush below on <640px and overlay on >=640px
 * - Active: plays taha-video-cv.mp4 inline with EN/AR WebVTT captions, collapsible transcript,
 *   and seamless timestamp handoff to Theater modal
 */
export function HeroMediaCard({
  locale,
  initialTime = 0,
  onExpandTheater,
  restoreFocusRef,
}: HeroMediaCardProps) {
  const [playingInline, setPlayingInline] = useState(false);
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isAr = locale === 'ar';
  const t = (text: { en: string; ar: string }) => text[locale];

  useEffect(() => {
    if (!playingInline || !videoRef.current || initialTime <= 0) return;
    const vid = videoRef.current;
    const seek = () => {
      if (initialTime > 0 && initialTime < (vid.duration || Infinity)) {
        vid.currentTime = initialTime;
      }
    };
    if (vid.readyState >= 1) {
      seek();
    } else {
      vid.addEventListener('loadedmetadata', seek, { once: true });
      return () => vid.removeEventListener('loadedmetadata', seek);
    }
  }, [playingInline, initialTime]);

  const handleExpand = () => {
    const currentTime = videoRef.current?.currentTime ?? initialTime;
    setPlayingInline(false);
    onExpandTheater(currentTime);
  };

  return (
    <div className="eng-card overflow-hidden rounded-2xl p-2">
      {playingInline ? (
        <div className="overflow-hidden rounded-lg border border-white/10 bg-[#09090B]">
          {/* Compact Inline Player Control Bar */}
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#111319] px-3 py-2 sm:px-3.5"
          >
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-200">
              <Film className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
              <span>{isAr ? 'الفيديو التعريفي (2:47)' : 'Video CV (2:47)'}</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleExpand}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/50 hover:text-white md:min-h-[36px]"
              >
                <Maximize2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>{isAr ? 'تكبير العرض' : 'Expand Theater'}</span>
              </button>

              <button
                type="button"
                onClick={() => setPlayingInline(false)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-white/25 hover:text-white md:min-h-[36px]"
              >
                <ImageIcon className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                <span>{isAr ? 'العودة للصورة' : 'Back to Portrait'}</span>
              </button>
            </div>
          </div>

          <div dir="ltr" className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src="/media/taha-video-cv.mp4"
              poster="/media/taha-portrait.jpg"
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
            >
              <track
                kind="captions"
                src="/media/taha-video-cv-en.vtt"
                srcLang="en"
                label="English"
                default={!isAr}
              />
              <track
                kind="captions"
                src="/media/taha-video-cv-ar.vtt"
                srcLang="ar"
                label="العربية"
                default={isAr}
              />
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          {/* Collapsible Bilingual Transcript */}
          <div dir={isAr ? 'rtl' : 'ltr'} className="border-t border-white/[0.08] bg-[#111319] px-3.5 py-2.5">
            <button
              type="button"
              onClick={() => setTranscriptOpen((v) => !v)}
              aria-expanded={transcriptOpen}
              className="flex min-h-[40px] w-full items-center justify-between gap-2 text-start font-mono text-xs text-zinc-300 transition hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                {isAr ? 'النص الكامل للفيديو (ترجمة وفصول)' : 'Read Video Transcript & Chapters'}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-zinc-400 transition-transform ${transcriptOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {transcriptOpen && (
              <div className="mt-2.5 space-y-2.5 border-t border-white/[0.08] pt-3">
                {VIDEO_TRANSCRIPT_CHAPTERS.map((ch) => (
                  <div key={ch.time} className="space-y-1 text-xs">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span dir="ltr" className="font-mono text-sky-400 tabular-nums">
                        {ch.time}
                      </span>
                      <span className="font-semibold text-zinc-100">{t(ch.heading)}</span>
                    </div>
                    <p className="leading-relaxed text-zinc-300">{t(ch.text)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="relative aspect-video overflow-hidden rounded-lg bg-zinc-950">
            <img
              src="/media/taha-portrait.jpg"
              alt={isAr ? 'صورة طه شعبان — مهندس أنظمة خلفية وذكاء اصطناعي' : 'Taha Shabaan — Backend & AI Systems Engineer'}
              className="h-full w-full object-cover object-top"
            />

            {/* Bottom overlay only on >=sm so small phone screens never cover Taha's face */}
            <div className="hidden bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/35 to-transparent sm:absolute sm:inset-0 sm:block" />

            <div
              dir={isAr ? 'rtl' : 'ltr'}
              className="hidden sm:absolute sm:inset-x-5 sm:bottom-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between sm:gap-3"
            >
              <div>
                <div className="font-mono text-xs text-zinc-300">
                  {t(STUDIO_COPY.portraitCaption)}
                </div>
                <div className="mt-0.5 font-display text-lg font-semibold text-white">
                  {t(STUDIO_COPY.name)}
                </div>
              </div>

              <button
                ref={restoreFocusRef}
                type="button"
                onClick={() => setPlayingInline(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Play className="h-3.5 w-3.5 fill-zinc-950" aria-hidden="true" />
                <span>{t(STUDIO_COPY.watchVideoCta)}</span>
              </button>
            </div>
          </div>

          {/* Flush-aligned below-image Video CV Bar on Small Phones (<640px) */}
          <div
            dir={isAr ? 'rtl' : 'ltr'}
            className="flex flex-col gap-3 pt-3 sm:hidden"
          >
            <div>
              <div className="font-mono text-xs text-zinc-400">
                {t(STUDIO_COPY.portraitCaption)}
              </div>
              <div className="mt-0.5 font-display text-base font-semibold text-white">
                {t(STUDIO_COPY.name)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPlayingInline(true)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <Play className="h-3.5 w-3.5 fill-zinc-950" aria-hidden="true" />
              <span>{t(STUDIO_COPY.watchVideoCta)}</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}
