'use client';

import { Locale, WHATSAPP_URLS } from '@/data/portfolioData';

interface FloatingWhatsAppButtonProps {
  locale: Locale;
  visible: boolean;
}

/**
 * Smart scroll-aware WhatsApp button:
 * - Hidden while Hero or Contact Banner is visible so it never overlaps About Me on phones
 *   or duplicates visible WhatsApp CTAs
 * - Anchored to bottom-end corner (right in LTR, left in RTL) away from reading left-edge
 */
export function FloatingWhatsAppButton({ locale, visible }: FloatingWhatsAppButtonProps) {
  const isAr = locale === 'ar';

  if (!visible) return null;

  return (
    <a
      href={WHATSAPP_URLS[locale]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={isAr ? 'تواصل مباشر عبر واتساب' : 'Chat directly on WhatsApp'}
      style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      className={`group fixed z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#111319] text-xs font-semibold text-zinc-100 shadow-lg transition hover:border-emerald-400/60 hover:bg-[#151923] hover:text-white sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-2.5 ${
        isAr ? 'left-4 sm:left-5' : 'right-4 sm:right-5'
      }`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 transition group-hover:bg-emerald-500 group-hover:text-zinc-950">
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M12.03 2C6.51 2 2.04 6.47 2.04 12c0 1.76.46 3.48 1.33 5l-1.41 5.15 5.27-1.38c1.46.8 3.1 1.22 4.8 1.22 5.52 0 9.99-4.47 9.99-10S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.43 1.33-1.99 1.41-.51.07-1.17.1-1.88-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13s.78-2.22 1.06-2.52c.28-.3.61-.38.81-.38.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43z" />
        </svg>
      </span>

      <span className={`hidden sm:inline ${isAr ? 'font-arabic' : 'font-display'}`}>
        {isAr ? 'واتساب مباشر' : 'WhatsApp'}
      </span>
    </a>
  );
}
