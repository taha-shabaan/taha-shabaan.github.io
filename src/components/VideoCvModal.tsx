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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-[#111318] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-sky-400">
              <Film className="h-4 w-4" />
            </span>
            <div>
              <div className="font-display text-sm font-semibold text-zinc-100">
                {locale === 'ar' ? 'طه شعبان — الفيديو التعريفي (2:34)' : 'Taha Shabaan — Video CV (2:34)'}
              </div>
              <div className="font-mono text-[11px] text-zinc-400">
                AI Software Engineer · Go · Node.js · TypeScript · PostgreSQL · Python
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-900 px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              {locale === 'ar' ? 'تحميل PDF' : 'Download PDF'}
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/5 hover:text-white"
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
