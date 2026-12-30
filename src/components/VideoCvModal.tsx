'use client';

import { useEffect } from 'react';
import { Download, Film, X } from 'lucide-react';
import { Locale } from '@/data/portfolioData';

interface VideoCvModalProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
}

export function VideoCvModal({ open, onClose, locale }: VideoCvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={locale === 'ar' ? 'الفيديو التعريفي لطه شعبان' : 'Taha Shabaan Video CV'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-2.5 backdrop-blur-md sm:p-5"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111318] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-3 sm:px-5 sm:py-3.5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-sky-400">
              <Film className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate font-display text-xs font-semibold text-zinc-100 sm:text-sm">
                {locale === 'ar' ? 'طه شعبان — الفيديو التعريفي (2:47)' : 'Taha Shabaan — Video CV (2:47)'}
              </div>
              <div className="hidden truncate font-mono text-[11px] text-zinc-400 sm:block">
                AI Software Engineer · Go · Node.js · React · PostgreSQL · LangChain · LangGraph · RAG
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{locale === 'ar' ? 'تحميل PDF' : 'Download PDF'}</span>
              <span className="sm:hidden">PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" />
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
    </div>
  );
}
