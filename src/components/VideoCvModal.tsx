'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, FileText, Film, X } from 'lucide-react';
import { Locale, VIDEO_TRANSCRIPT_CHAPTERS } from '@/data/portfolioData';

interface VideoCvModalProps {
  open: boolean;
  initialTime?: number;
  onClose: (currentTime: number) => void;
  locale: Locale;
}

export function VideoCvModal({ open, initialTime = 0, onClose, locale }: VideoCvModalProps) {
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isAr = locale === 'ar';
  const t = (text: { en: string; ar: string }) => text[locale];

  const handleClose = () => {
    const currentTime = videoRef.current?.currentTime ?? initialTime;
    onClose(currentTime);
  };

  // Lock body scroll, place initial focus, handle Escape + Tab focus trap
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        const currentTime = videoRef.current?.currentTime ?? initialTime;
        onClose(currentTime);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, initialTime, onClose]);

  // Preserve playback position seamlessly when expanding from inline player
  useEffect(() => {
    if (!open || !videoRef.current || initialTime <= 0) return;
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
  }, [open, initialTime]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'الفيديو التعريفي لطه شعبان' : 'Taha Shabaan Video CV'}
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-2.5 backdrop-blur-md sm:p-5"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto rounded-2xl border border-white/10 bg-[#111319] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-sky-400">
              <Film className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-semibold text-zinc-100">
                {isAr ? 'طه شعبان — الفيديو التعريفي (2:47)' : 'Taha Shabaan — Video CV (2:47)'}
              </div>
              <div className="hidden truncate font-mono text-xs text-zinc-400 sm:block">
                {isAr
                  ? 'مهندس أنظمة خلفية وذكاء اصطناعي · Go · React · PostgreSQL · LangChain · LangGraph · RAG'
                  : 'Backend & AI Systems Engineer · Go · React · PostgreSQL · LangChain · LangGraph · RAG'}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/50 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isAr ? 'تحميل PDF' : 'Download PDF'}</span>
              <span className="sm:hidden">PDF</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label={isAr ? 'إغلاق نافذة الفيديو' : 'Close video modal'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div dir="ltr" className="relative aspect-video w-full shrink-0 bg-black">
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

        <div className="border-t border-white/[0.08] bg-[#111319] px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => setTranscriptOpen((v) => !v)}
            aria-expanded={transcriptOpen}
            className="flex min-h-[44px] w-full items-center justify-between gap-2 text-start font-mono text-xs text-zinc-300 transition hover:text-white"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-sky-400" aria-hidden="true" />
              {isAr ? 'عرض النص الكامل والفصول' : 'Show Full Transcript & Chapters'}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-zinc-400 transition-transform ${transcriptOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {transcriptOpen && (
            <div className="mt-2 grid gap-3 border-t border-white/[0.08] pt-3 sm:grid-cols-2">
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
    </div>
  );
}
