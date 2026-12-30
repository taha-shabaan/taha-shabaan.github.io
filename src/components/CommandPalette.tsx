'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Box,
  Copy,
  Download,
  Globe,
  MessageCircle,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { Locale, PROFILE, SystemId, WHATSAPP_URLS } from '@/data/portfolioData';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  onNavigate: (sectionKey: string) => void;
  onInspectSystem: (systemId: SystemId) => void;
  onToggleLocale: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: { en: string; ar: string };
  label: { en: string; ar: string };
  hint: { en: string; ar: string };
  keywords: string;
  icon: 'nav' | '3d' | 'download' | 'copy' | 'whatsapp' | 'lang';
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  locale,
  onNavigate,
  onInspectSystem,
  onToggleLocale,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const isAr = locale === 'ar';

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-experience',
        group: { en: 'Navigate', ar: 'التنقل' },
        label: { en: 'Jump to Engineering Experience', ar: 'الانتقال إلى الخبرات الهندسية' },
        hint: { en: 'Section', ar: 'قسم' },
        keywords: 'experience work history roles jobs namy refund mednet',
        icon: 'nav',
        run: () => onNavigate('experience'),
      },
      {
        id: 'nav-projects',
        group: { en: 'Navigate', ar: 'التنقل' },
        label: { en: 'Jump to Selected Production Systems', ar: 'الانتقال إلى الأنظمة الإنتاجية' },
        hint: { en: 'Section', ar: 'قسم' },
        keywords: 'projects systems namy genz leopard code',
        icon: 'nav',
        run: () => onNavigate('projects'),
      },
      {
        id: 'nav-blueprint',
        group: { en: 'Navigate', ar: 'التنقل' },
        label: { en: 'Jump to Architecture Blueprint', ar: 'الانتقال إلى مختبر المعمارية' },
        hint: { en: 'Section', ar: 'قسم' },
        keywords: 'blueprint requirements architecture rag erp',
        icon: 'nav',
        run: () => onNavigate('blueprint'),
      },
      {
        id: 'nav-skills',
        group: { en: 'Navigate', ar: 'التنقل' },
        label: { en: 'Jump to Technical Stack & Contact', ar: 'الانتقال إلى المهارات والتواصل' },
        hint: { en: 'Section', ar: 'قسم' },
        keywords: 'skills stack education contact email phone',
        icon: 'nav',
        run: () => onNavigate('skills'),
      },
      {
        id: '3d-namy',
        group: { en: '3D Architecture Simulations', ar: 'محاكاة المعمارية 3D' },
        label: { en: 'Inspect Namy (Go DDD · 180+ Endpoints)', ar: 'استعراض Namy (Go DDD · +180 API)' },
        hint: { en: 'SYS-01', ar: 'SYS-01' },
        keywords: '3d namy go ddd erp inventory vat',
        icon: '3d',
        run: () => onInspectSystem('namy'),
      },
      {
        id: '3d-genz',
        group: { en: '3D Architecture Simulations', ar: 'محاكاة المعمارية 3D' },
        label: { en: 'Inspect GenZ (Paymob/Kashier · Bosta · S3)', ar: 'استعراض GenZ (دفع موحد · Bosta · S3)' },
        hint: { en: 'SYS-02', ar: 'SYS-02' },
        keywords: '3d genz paymob kashier bosta s3 azure',
        icon: '3d',
        run: () => onInspectSystem('genzapp'),
      },
      {
        id: '3d-leopard',
        group: { en: '3D Architecture Simulations', ar: 'محاكاة المعمارية 3D' },
        label: { en: 'Inspect Leopard (1,000+ SKUs · MongoDB)', ar: 'استعراض Leopard (+1,000 منتج · MongoDB)' },
        hint: { en: 'SYS-03', ar: 'SYS-03' },
        keywords: '3d leopard sku mongodb csv excel paymob',
        icon: '3d',
        run: () => onInspectSystem('leopard'),
      },
      {
        id: '3d-refund',
        group: { en: '3D Architecture Simulations', ar: 'محاكاة المعمارية 3D' },
        label: { en: 'Inspect Refund API (-65% PG · Iyzico)', ar: 'استعراض Refund API (-65% PG · Iyzico)' },
        hint: { en: 'EXP-02', ar: 'EXP-02' },
        keywords: '3d refund postgresql latency cte iyzico webhook idempotency',
        icon: '3d',
        run: () => onInspectSystem('refund'),
      },
      {
        id: '3d-mednet',
        group: { en: '3D Architecture Simulations', ar: 'محاكاة المعمارية 3D' },
        label: { en: 'Inspect MedNet (GIST 23P01 · LangGraph RAG)', ar: 'استعراض MedNet (قيد GIST · LangGraph RAG)' },
        hint: { en: 'EXP-04', ar: 'EXP-04' },
        keywords: '3d mednet gist postgis langchain langgraph rag ai medical',
        icon: '3d',
        run: () => onInspectSystem('mednet'),
      },
      {
        id: 'act-cv',
        group: { en: 'Quick Actions', ar: 'إجراءات سريعة' },
        label: { en: 'Download CV (PDF)', ar: 'تحميل السيرة الذاتية (PDF)' },
        hint: { en: '1 page · 2026', ar: 'صفحة واحدة' },
        keywords: 'download cv resume pdf',
        icon: 'download',
        run: () => {
          const a = document.createElement('a');
          a.href = '/Taha_Shabaan_Software_Engineer.pdf';
          a.download = 'Taha_Shabaan_Software_Engineer.pdf';
          a.click();
        },
      },
      {
        id: 'act-email',
        group: { en: 'Quick Actions', ar: 'إجراءات سريعة' },
        label: { en: `Copy Email (${PROFILE.email})`, ar: `نسخ البريد الإلكتروني (${PROFILE.email})` },
        hint: { en: 'Clipboard', ar: 'نسخ' },
        keywords: 'copy email mail contact tahashabaan',
        icon: 'copy',
        run: onCopyEmail,
      },
      {
        id: 'act-wa',
        group: { en: 'Quick Actions', ar: 'إجراءات سريعة' },
        label: { en: 'Chat directly on WhatsApp', ar: 'مراسلة مباشرة عبر واتساب' },
        hint: { en: 'External', ar: 'خارجي' },
        keywords: 'whatsapp chat message phone contact',
        icon: 'whatsapp',
        run: () => window.open(WHATSAPP_URLS[locale], '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-lang',
        group: { en: 'Quick Actions', ar: 'إجراءات سريعة' },
        label: { en: 'Switch Language (EN / العربية)', ar: 'تبديل اللغة (EN / العربية)' },
        hint: { en: isAr ? 'EN' : 'AR', ar: isAr ? 'EN' : 'AR' },
        keywords: 'language locale arabic english rtl toggle',
        icon: 'lang',
        run: onToggleLocale,
      },
    ],
    [locale, isAr, onNavigate, onInspectSystem, onToggleLocale, onCopyEmail]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.en.toLowerCase().includes(q) ||
        c.label.ar.toLowerCase().includes(q) ||
        c.keywords.includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => inputRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length > 0 ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length > 0 ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const renderIcon = (kind: CommandItem['icon']) => {
    switch (kind) {
      case '3d':
        return <Box className="h-4 w-4 text-sky-400" aria-hidden="true" />;
      case 'download':
        return <Download className="h-4 w-4 text-zinc-300" aria-hidden="true" />;
      case 'copy':
        return <Copy className="h-4 w-4 text-zinc-300" aria-hidden="true" />;
      case 'whatsapp':
        return <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />;
      case 'lang':
        return <Globe className="h-4 w-4 text-sky-400" aria-hidden="true" />;
      default:
        return <ArrowRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? 'لوحة الأوامر السريعة' : 'Engineering Command Palette'}
      dir={isAr ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#111319] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
          <label htmlFor="cmd-palette-input" className="sr-only">
            {isAr ? 'ابحث عن قسم أو نظام أو إجراء' : 'Search sections, 3D systems, or actions'}
          </label>
          <input
            id="cmd-palette-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr ? 'ابحث: Namy، MedNet، تحميل CV، نسخ البريد...' : 'Type a command or system (Namy, RAG, CV, Email)...'
            }
            className="min-h-[36px] flex-1 bg-transparent text-sm text-zinc-100 placeholder-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق لوحة الأوامر' : 'Close command palette'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-zinc-400">
              {isAr ? 'لا توجد نتائج مطابقة.' : 'No matching commands.'}
            </div>
          ) : (
            <ul role="listbox" aria-label={isAr ? 'نتائج الأوامر' : 'Commands'} className="space-y-1">
              {filtered.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-sm transition ${
                        active
                          ? 'bg-white/[0.08] text-white'
                          : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {renderIcon(item.icon)}
                        <span className="truncate">{item.label[locale]}</span>
                      </span>
                      <span className="shrink-0 font-mono text-xs text-zinc-400">{item.hint[locale]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#0c0e14] px-4 py-2.5 font-mono text-xs text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{isAr ? 'تنقل سريع للمهندسين' : 'Engineering Quick Jump'}</span>
          </span>
          <span dir="ltr">↑↓ · Enter · Esc</span>
        </div>
      </div>
    </div>
  );
}
