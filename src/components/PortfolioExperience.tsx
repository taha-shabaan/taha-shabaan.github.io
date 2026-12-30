'use client';

import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Box,
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  Github,
  Globe,
  Layers,
  Linkedin,
  ListChecks,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import {
  BLUEPRINT_SCENARIOS,
  BlueprintScenario,
  EXPERIENCE_ITEMS,
  HERO_STACK_ITEMS,
  Locale,
  matchBlueprintScenario,
  PROFILE,
  SHOWCASE_PROJECTS,
  SKILL_TIERS,
  STAGE_METADATA,
  STUDIO_COPY,
  SystemId,
  WHATSAPP_URLS,
} from '@/data/portfolioData';
import { StudioStageLoader } from '@/components/three/StudioStageLoader';
import type { StudioStageTarget } from '@/components/three/StudioStage3D';
import { VideoCvModal } from '@/components/VideoCvModal';
import { FloatingWhatsAppButton } from '@/components/FloatingWhatsAppButton';
import { HeroMediaCard } from '@/components/HeroMediaCard';
import { CommandPalette } from '@/components/CommandPalette';

type SectionAnchor = 'intro' | 'experience' | 'projects' | 'blueprint' | 'skills';
type ProjectTab = 'impact' | 'code';
type CopyState = { id: string; status: 'copied' | 'failed' } | null;

type BlueprintFeedback =
  | { kind: 'idle' }
  | { kind: 'empty' }
  | { kind: 'fallback'; query: string }
  | { kind: 'matched'; keywords: string[] };

const HIGHLIGHT_STACK = new Set(['React', 'LangChain', 'LangGraph', 'RAG']);

export function PortfolioExperience() {
  const [locale, setLocale] = useState<Locale>('en');
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoTime, setVideoTime] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [forceMount3D, setForceMount3D] = useState(false);

  const [stageTarget, setStageTarget] = useState<StudioStageTarget>('namy');
  const [isBlueprintSynced, setIsBlueprintSynced] = useState<boolean>(false);
  const [blueprintStageTitle, setBlueprintStageTitle] = useState<string | null>(null);
  const [blueprintStageSub, setBlueprintStageSub] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<SectionAnchor>('intro');

  const [heroInView, setHeroInView] = useState(true);
  const [contactInView, setContactInView] = useState(false);

  const [projectTabs, setProjectTabs] = useState<Record<string, ProjectTab>>({
    namy: 'impact',
    genzapp: 'impact',
    leopard: 'impact',
  });
  const [copyState, setCopyState] = useState<CopyState>(null);

  const [requirementInput, setRequirementInput] = useState('');
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintScenario>(BLUEPRINT_SCENARIOS[0]);
  const [blueprintFeedback, setBlueprintFeedback] = useState<BlueprintFeedback>({ kind: 'idle' });

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const contactBannerRef = useRef<HTMLDivElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const heroVideoBtnRef = useRef<HTMLButtonElement | null>(null);
  const activeBlueprintRef = useRef<BlueprintScenario>(activeBlueprint);
  const manualSelectLockUntilRef = useRef<number>(0);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emailTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cmdBtnRef = useRef<HTMLButtonElement | null>(null);

  const isAr = locale === 'ar';
  const t = useCallback((text: { en: string; ar: string }) => text[locale], [locale]);
  const bodyLeading = isAr ? 'leading-[1.95]' : 'leading-[1.7]';

  useEffect(() => {
    activeBlueprintRef.current = activeBlueprint;
  }, [activeBlueprint]);

  // Sync <html lang> and <html dir> cleanly on every locale toggle
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }, [locale, isAr]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
    };
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Engineering Command Palette
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  // Mobile navigation drawer: Escape key + body scroll lock + focus restoration
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Track Hero & Contact Banner visibility so FloatingWhatsAppButton hides when redundant
  useEffect(() => {
    const heroEl = sectionRefs.current.intro;
    const contactEl = contactBannerRef.current;
    if (!heroEl && !contactEl) return;

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroEl) setHeroInView(entry.isIntersecting);
          if (entry.target === contactEl) setContactInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    if (heroEl) visibilityObserver.observe(heroEl);
    if (contactEl) visibilityObserver.observe(contactEl);
    return () => visibilityObserver.disconnect();
  }, []);

  const syncStageToSystem = useCallback(
    (
      systemId: SystemId,
      options?: { blueprintMode?: boolean; customTitle?: string; customSub?: string; manual?: boolean }
    ) => {
      if (options?.manual) {
        manualSelectLockUntilRef.current = Date.now() + 1400;
      }
      setStageTarget(systemId);
      setIsBlueprintSynced(Boolean(options?.blueprintMode));
      setBlueprintStageTitle(options?.blueprintMode ? (options.customTitle ?? null) : null);
      setBlueprintStageSub(options?.blueprintMode ? (options.customSub ?? null) : null);
    },
    []
  );

  // Single-mount leaf IntersectionObserver (never torn down on Blueprint clicks)
  useEffect(() => {
    const leafKeys = [
      'intro',
      ...EXPERIENCE_ITEMS.map((e) => e.id),
      ...SHOWCASE_PROJECTS.map((p) => `proj-${p.id}`),
      'blueprint',
      'skills',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const nav = entry.target.getAttribute('data-nav') as SectionAnchor | null;
          const sys = entry.target.getAttribute('data-system') as SystemId | null;

          if (nav) setActiveNav(nav);

          if (Date.now() < manualSelectLockUntilRef.current) continue;

          if (sys) {
            syncStageToSystem(sys);
          } else if (nav === 'blueprint') {
            const bp = activeBlueprintRef.current;
            syncStageToSystem(bp.linkedSystemId, {
              blueprintMode: true,
              customTitle: bp.title.en,
              customSub: bp.recommendedStack.slice(0, 5).join(' · '),
            });
          } else if (nav === 'skills') {
            setStageTarget('skills');
            setIsBlueprintSynced(false);
            setBlueprintStageTitle(null);
            setBlueprintStageSub(null);
          }
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: 0.05 }
    );

    for (const key of leafKeys) {
      const el = sectionRefs.current[key];
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [syncStageToSystem]);

  const scrollTo = (key: string) => {
    setMobileMenuOpen(false);
    const el = sectionRefs.current[key];
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleInspectIn3D = (systemId: SystemId) => {
    syncStageToSystem(systemId, { manual: true });
    setForceMount3D(true);
    if (window.matchMedia('(max-width: 1023px)').matches) {
      scrollTo('stage-3d');
    }
  };

  const handleStageQuickSelect = (target: StudioStageTarget) => {
    manualSelectLockUntilRef.current = Date.now() + 1400;
    if (target === 'hero' || target === 'skills') {
      setStageTarget(target);
      setIsBlueprintSynced(false);
      setBlueprintStageTitle(null);
      setBlueprintStageSub(null);
    } else {
      syncStageToSystem(target, { manual: true });
    }
  };

  const handleCopyCode = async (id: string, code: string) => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = code;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    setCopyState({ id, status: ok ? 'copied' : 'failed' });
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopyState((curr) => (curr?.id === id ? null : curr));
      copyTimerRef.current = null;
    }, 2400);
  };

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      if (emailTimerRef.current) clearTimeout(emailTimerRef.current);
      emailTimerRef.current = setTimeout(() => {
        setEmailCopied(false);
        emailTimerRef.current = null;
      }, 2400);
    } catch {
      // ignore if clipboard blocked; mailto link remains clickable
    }
  }, []);

  const handleSelectScenario = (scenario: BlueprintScenario) => {
    setActiveBlueprint(scenario);
    setRequirementInput(scenario.promptExample[locale]);
    setBlueprintFeedback({ kind: 'idle' });
    syncStageToSystem(scenario.linkedSystemId, {
      blueprintMode: true,
      customTitle: scenario.title[locale],
      customSub: scenario.recommendedStack.slice(0, 5).join(' · '),
      manual: true,
    });
  };

  const handleBlueprintSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = requirementInput.trim();
    if (!trimmed) {
      setBlueprintFeedback({ kind: 'empty' });
      return;
    }

    const result = matchBlueprintScenario(trimmed);
    setActiveBlueprint(result.scenario);
    setBlueprintFeedback(
      result.isFallback
        ? { kind: 'fallback', query: trimmed }
        : { kind: 'matched', keywords: result.matchedKeywords.slice(0, 4) }
    );
    syncStageToSystem(result.scenario.linkedSystemId, {
      blueprintMode: true,
      customTitle: result.scenario.title[locale],
      customSub: result.scenario.recommendedStack.slice(0, 5).join(' · '),
      manual: true,
    });
  };

  // Compute localized 3D HUD title & subtitle dynamically
  const stageTitle = isBlueprintSynced && blueprintStageTitle
    ? blueprintStageTitle
    : stageTarget === 'hero' || stageTarget === 'skills'
      ? isAr
        ? 'المهارات التقنية والشهادات'
        : 'Technical Stack & Credentials'
      : `${STAGE_METADATA[stageTarget].code} — ${t(STAGE_METADATA[stageTarget].name)}`;

  const stageSub = isBlueprintSynced && blueprintStageSub
    ? blueprintStageSub
    : stageTarget === 'hero' || stageTarget === 'skills'
      ? isAr
        ? 'بكالوريوس علوم الحاسب 2025 · وكلاء الذكاء الاصطناعي 2026'
        : 'B.Sc. CS 2025 · GenAI Agents Bootcamp 2026'
      : t(STAGE_METADATA[stageTarget].sub);

  const navItems = [
    ['intro', STUDIO_COPY.navChapters.intro],
    ['experience', STUDIO_COPY.navChapters.experience],
    ['projects', STUDIO_COPY.navChapters.projects],
    ['blueprint', STUDIO_COPY.navChapters.blueprint],
    ['skills', STUDIO_COPY.navChapters.skills],
  ] as const;

  return (
    <div className={`min-h-screen bg-[#09090B] text-zinc-100 ${isAr ? 'font-arabic' : ''}`}>
      {/* Skip Link for Keyboard & Screen Reader Users (constant padding, transform-only reveal) */}
      <a
        href="#main-content"
        className="fixed start-4 top-4 z-50 -translate-y-24 rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-transform focus:translate-y-0"
      >
        {t(STUDIO_COPY.skipToContent)}
      </a>

      {/* ==================== STICKY GLASS NAVBAR ==================== */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#09090B]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1540px] items-center justify-between gap-2 px-4 py-3 sm:px-8 lg:px-10">
          <a
            href="#intro"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('intro');
            }}
            className="flex min-h-[44px] items-center gap-2.5 text-start md:min-h-[40px]"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#111319] font-mono text-xs font-semibold text-sky-300">
              TS
            </span>
            <span className="font-display text-sm font-semibold text-zinc-100">
              {t(STUDIO_COPY.name)}
            </span>
          </a>

          {/* Desktop & Tablet Nav (>=768px) */}
          <nav
            aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map(([key, label]) => (
              <a
                key={key}
                href={`#${key}`}
                aria-current={activeNav === key ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(key);
                }}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition ${
                  activeNav === key
                    ? 'bg-white/[0.09] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                {t(label)}
              </a>
            ))}
          </nav>

          {/* Right Controls: Cmd+K + PDF + EN/AR + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2">
            <button
              ref={cmdBtnRef}
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label={isAr ? 'فتح لوحة الأوامر السريعة (Ctrl+K)' : 'Open command palette (Cmd+K)'}
              className="hidden min-h-[38px] items-center gap-2 rounded-lg border border-white/10 bg-[#111319] px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-sky-400/50 hover:text-white lg:inline-flex"
            >
              <Search className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              <span dir="ltr">⌘K</span>
            </button>

            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/50 hover:text-white md:inline-flex"
            >
              <Download className="h-3.5 w-3.5 -translate-y-[1px] text-sky-400" aria-hidden="true" />
              <span>CV PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setLocale((l) => (l === 'en' ? 'ar' : 'en'))}
              aria-label={isAr ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition hover:border-sky-400/50 hover:text-white md:min-h-[38px]"
            >
              <Globe className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{isAr ? 'EN' : 'العربية'}</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen
                  ? isAr
                    ? 'إغلاق قائمة التنقل'
                    : 'Close navigation menu'
                  : isAr
                    ? 'فتح قائمة التنقل'
                    : 'Open navigation menu'
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#111319] text-zinc-200 transition hover:border-sky-400/50 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer with Backdrop Click-to-Close */}
        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 top-[68px] z-20 bg-black/70 backdrop-blur-sm md:hidden"
              onClick={() => {
                setMobileMenuOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-hidden="true"
            />
            <div
              id="mobile-nav-drawer"
              className="relative z-30 border-t border-white/[0.08] bg-[#0c0e14] px-4 pb-5 pt-3 shadow-2xl md:hidden"
            >
              <nav aria-label={isAr ? 'تنقل الجوال' : 'Mobile navigation'} className="grid grid-cols-2 gap-2">
                {navItems.map(([key, label]) => (
                  <a
                    key={key}
                    href={`#${key}`}
                    aria-current={activeNav === key ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(key);
                    }}
                    className={`flex min-h-[44px] items-center justify-center rounded-xl border px-3 text-sm font-medium transition ${
                      activeNav === key
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                        : 'border-white/[0.08] bg-[#111319] text-zinc-200 hover:border-white/20'
                    }`}
                  >
                    {t(label)}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setForceMount3D(true);
                    scrollTo('stage-3d');
                  }}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/10 px-3 text-sm font-medium text-sky-200"
                >
                  <Box className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? 'محاكي 3D' : '3D Simulator'}</span>
                </button>
              </nav>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
                <a
                  href="/Taha_Shabaan_Software_Engineer.pdf"
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-zinc-50 px-3 text-xs font-semibold text-zinc-950"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t(STUDIO_COPY.downloadPdfCta)}</span>
                </a>
                <a
                  href={WHATSAPP_URLS[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 text-xs font-semibold text-emerald-200"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>
          </>
        )}

        {/* CSS-only Scroll-Driven Reading Progress Hairline */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none h-[2px] w-full bg-sky-400/75"
        />
      </header>

      {/* ==================== MAIN CONTENT LANDMARK ==================== */}
      <main id="main-content">
        {/* ==================== HERO ==================== */}
        <section
          id="intro"
          ref={(el) => {
            sectionRefs.current.intro = el;
          }}
          data-nav="intro"
          className="scroll-mt-20 border-b border-white/[0.08]"
        >
          <div className="mx-auto max-w-[1540px] px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-16">
            <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-6">
              {/* 1. Headline, Positioning & Inline Stack Metadata */}
              <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-6 lg:col-start-1 lg:row-start-1">
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#111319] px-3.5 py-1.5 text-xs text-zinc-300">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>{t(STUDIO_COPY.statusPill)}</span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-balance font-display text-3xl font-bold leading-[1.12] tracking-tight text-zinc-50 sm:text-5xl xl:text-[3.5rem]">
                    {t(STUDIO_COPY.heroHeadlineMain)}
                  </h1>
                  <p className={`text-pretty text-base font-medium text-zinc-300 sm:text-xl ${isAr ? 'leading-[1.7]' : 'leading-[1.5]'}`}>
                    {t(STUDIO_COPY.heroHeadlineSub)}
                  </p>
                  <div
                    dir="ltr"
                    className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 font-mono text-xs leading-relaxed text-zinc-400"
                  >
                    {HERO_STACK_ITEMS.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span className={HIGHLIGHT_STACK.has(item) ? 'font-semibold text-sky-300' : 'text-zinc-300'}>
                          {item}
                        </span>
                        {idx < HERO_STACK_ITEMS.length - 1 && (
                          <span className="text-zinc-600" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. Portrait & Play-in-Place Video CV Card */}
              <div className="min-w-0 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:self-center">
                <HeroMediaCard
                  locale={locale}
                  initialTime={videoTime}
                  restoreFocusRef={heroVideoBtnRef}
                  onExpandTheater={(currentTime) => {
                    setVideoTime(currentTime);
                    setVideoOpen(true);
                  }}
                />
              </div>

              {/* 3. Verbatim About Me + Focused 2-CTA Bar + Quiet Social Links */}
              <div className="min-w-0 space-y-5 lg:col-span-6 lg:col-start-1 lg:row-start-2">
                <div className="eng-card rounded-2xl p-5 sm:p-6">
                  <h2 className="font-display text-sm font-semibold text-zinc-100">
                    {t(STUDIO_COPY.aboutMeLabel)}
                  </h2>
                  <p className={`mt-2.5 text-pretty text-[15px] text-zinc-300 sm:text-base ${bodyLeading}`}>
                    {t(STUDIO_COPY.aboutMeVerbatim)}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <a
                      href="/Taha_Shabaan_Software_Engineer.pdf"
                      download
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 sm:flex-none"
                    >
                      <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t(STUDIO_COPY.downloadPdfCta)}</span>
                    </a>

                    <a
                      href={WHATSAPP_URLS[locale]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-[#111319] px-5 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-emerald-400/60 hover:text-white sm:flex-none"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>{isAr ? 'واتساب مباشر' : 'WhatsApp'}</span>
                    </a>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#111319] text-zinc-300 transition hover:border-white/25 hover:text-white"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#111319] text-zinc-300 transition hover:border-white/25 hover:text-white"
                      >
                        <Linkedin className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                    <span>{t(STUDIO_COPY.cvMeta)}</span>
                    <span className="text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <span>{t(STUDIO_COPY.availabilityNote)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Column Quantified Outcomes Strip (Solid Tabular Numerals, Zero Gradient Slop) */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
              {STUDIO_COPY.kpis.map((kpi) => (
                <div key={kpi.value + kpi.label.en} className="eng-card rounded-xl p-4 sm:p-5">
                  <div className="font-mono text-2xl font-bold tabular-nums text-zinc-50 sm:text-3xl">
                    {kpi.value}
                  </div>
                  <div className={`mt-1.5 text-xs text-zinc-400 sm:mt-2 sm:text-[13px] ${isAr ? 'leading-6' : 'leading-5'}`}>
                    {t(kpi.label)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== RESPONSIVE SPLIT: EDITORIAL FIRST ON MOBILE, STICKY 3D RIGHT ON DESKTOP ==================== */}
        <div className="mx-auto grid max-w-[1540px] grid-cols-1 lg:grid-cols-12">
          {/* Editorial Column (Experience -> Systems -> Blueprint -> Stack) */}
          <div className="order-1 min-w-0 space-y-20 px-4 py-12 sm:space-y-24 sm:px-8 lg:col-span-7 lg:px-10 lg:py-14">
            {/* ==================== ENGINEERING EXPERIENCE ==================== */}
            <section
              id="experience"
              ref={(el) => {
                sectionRefs.current.experience = el;
              }}
              data-nav="experience"
              className="scroll-mt-20 space-y-6 sm:space-y-8"
            >
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                  {t(STUDIO_COPY.sectionHeaders.experienceTitle)}
                </h2>
                <p className={`max-w-2xl text-pretty text-[15px] text-zinc-400 ${bodyLeading}`}>
                  {t(STUDIO_COPY.sectionHeaders.experienceSub)}
                </p>
              </div>

              <div
                className={`relative space-y-5 sm:space-y-6 ${
                  isAr ? 'border-r border-white/10 pr-5 sm:pr-8' : 'border-l border-white/10 pl-5 sm:pl-8'
                }`}
              >
                {EXPERIENCE_ITEMS.map((exp) => {
                  const isSynced = stageTarget === exp.linkedSystemId && !isBlueprintSynced;
                  return (
                    <article
                      key={exp.id}
                      id={exp.id}
                      ref={(el) => {
                        sectionRefs.current[exp.id] = el;
                      }}
                      data-nav="experience"
                      data-system={exp.linkedSystemId}
                      className="scroll-mt-20 relative"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-6 h-3 w-3 rounded-full border-2 border-[#09090B] transition sm:top-7 ${
                          isAr ? '-right-[27px] sm:-right-[39px]' : '-left-[27px] sm:-left-[39px]'
                        } ${isSynced ? 'bg-sky-400' : 'bg-zinc-600'}`}
                      />

                      <div className={`eng-card rounded-2xl p-4 sm:p-6 lg:p-7 ${isSynced ? 'eng-card-active' : ''}`}>
                        <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Briefcase className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                              <h3 className="font-display text-lg font-semibold text-zinc-50 sm:text-xl">
                                {t(exp.company)}
                              </h3>
                            </div>
                            <div className="text-xs font-medium text-zinc-300 sm:text-sm">
                              {t(exp.role)} <span className="text-zinc-400">· {t(exp.employmentType)}</span>
                            </div>
                          </div>

                          <span className="rounded-md border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300">
                            {t(exp.period)}
                          </span>
                        </div>

                        <p className={`mt-3.5 text-pretty text-sm text-zinc-400 sm:mt-4 sm:text-[15px] ${bodyLeading}`}>
                          {t(exp.summary)}
                        </p>

                        <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                          {exp.deliverables[locale].map((item) => (
                            <li
                              key={item}
                              className={`flex items-start gap-2.5 text-sm text-zinc-200 sm:gap-3 sm:text-[15px] ${bodyLeading}`}
                            >
                              <Check className="mt-1 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                          <div dir="ltr" className="font-mono text-xs text-zinc-400">
                            {exp.stack.join(' · ')}
                          </div>

                          <button
                            type="button"
                            aria-pressed={isSynced}
                            onClick={() => handleInspectIn3D(exp.linkedSystemId)}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition md:min-h-[36px] ${
                              isSynced
                                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                                : 'border-white/10 bg-[#09090B] text-zinc-300 hover:border-sky-400/40 hover:text-white'
                            }`}
                          >
                            <Box className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                            <span>
                              {isSynced ? t(STUDIO_COPY.stageUi.activeIn3d) : t(STUDIO_COPY.stageUi.inspectIn3d)}
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* ==================== SELECTED PRODUCTION SYSTEMS (NAMY, GENZ, LEOPARD) ==================== */}
            <section
              id="projects"
              ref={(el) => {
                sectionRefs.current.projects = el;
              }}
              data-nav="projects"
              className="scroll-mt-20 space-y-6 border-t border-white/[0.08] pt-14 sm:space-y-8"
            >
              <div className="space-y-2.5">
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                  {t(STUDIO_COPY.sectionHeaders.projectsTitle)}
                </h2>
                <p className={`max-w-2xl text-pretty text-[15px] text-zinc-400 ${bodyLeading}`}>
                  {t(STUDIO_COPY.sectionHeaders.projectsSub)}
                </p>
              </div>

              <div className="space-y-8 sm:space-y-10">
                {SHOWCASE_PROJECTS.map((project) => {
                  const isFocused = stageTarget === project.id && !isBlueprintSynced;
                  const activeTab: ProjectTab = projectTabs[project.id] ?? 'impact';
                  const tabPanelId = `panel-${project.id}`;

                  return (
                    <article
                      key={project.id}
                      id={`proj-${project.id}`}
                      ref={(el) => {
                        sectionRefs.current[`proj-${project.id}`] = el;
                      }}
                      data-nav="projects"
                      data-system={project.id}
                      className={`scroll-mt-20 eng-card overflow-hidden rounded-2xl ${isFocused ? 'eng-card-active' : ''}`}
                    >
                      {/* Clean Unobstructed Schematic Header (Zero Overlay Collision on Mobile) */}
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#0b0d12]">
                        <img
                          src={project.imagePath}
                          alt={`${project.name} — ${t(project.tagline)}`}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Dedicated Bar Below Diagram: Metric + Inspect in 3D + Explicit Live Domain Link */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] bg-[#0d1016] px-4 py-3 sm:px-6">
                        <span className="font-mono text-xs font-medium text-sky-300">
                          {project.code} · {t(project.headlineMetric)}
                        </span>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            aria-pressed={isFocused}
                            onClick={() => handleInspectIn3D(project.id)}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition md:min-h-[36px] ${
                              isFocused
                                ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                                : 'border-white/10 bg-[#111319] text-zinc-200 hover:border-sky-400/40 hover:text-white'
                            }`}
                          >
                            <Box className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                            <span>
                              {isFocused ? t(STUDIO_COPY.stageUi.activeIn3d) : t(STUDIO_COPY.stageUi.inspectIn3d)}
                            </span>
                          </button>

                          <a
                            href={project.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-zinc-50 px-3.5 py-1.5 font-mono text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 md:min-h-[36px]"
                          >
                            <span>{t(project.linkLabel)}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      <div className="space-y-4 p-4 sm:space-y-5 sm:p-6 lg:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <h3 className="font-display text-xl font-bold text-zinc-50 sm:text-2xl">
                              {project.name}
                            </h3>
                            <div className="font-mono text-xs text-zinc-400">
                              {t(project.category)}
                            </div>
                          </div>

                          {/* WAI-ARIA Tablist for Impact / Code */}
                          <div
                            role="tablist"
                            aria-label={isAr ? `عرض تفاصيل ${project.name}` : `${project.name} view`}
                            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#09090B] p-1"
                          >
                            <button
                              type="button"
                              role="tab"
                              id={`tab-impact-${project.id}`}
                              aria-selected={activeTab === 'impact'}
                              aria-controls={tabPanelId}
                              onClick={() => setProjectTabs((prev) => ({ ...prev, [project.id]: 'impact' }))}
                              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition md:min-h-[34px] ${
                                activeTab === 'impact'
                                  ? 'bg-white/10 text-white'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              <ListChecks className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                              <span>{isAr ? 'الإنجازات' : 'Impact'}</span>
                            </button>
                            <button
                              type="button"
                              role="tab"
                              id={`tab-code-${project.id}`}
                              aria-selected={activeTab === 'code'}
                              aria-controls={tabPanelId}
                              onClick={() => setProjectTabs((prev) => ({ ...prev, [project.id]: 'code' }))}
                              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition md:min-h-[34px] ${
                                activeTab === 'code'
                                  ? 'bg-white/10 text-white'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              <Code2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                              <span>{isAr ? 'الكود' : 'Code'}</span>
                            </button>
                          </div>
                        </div>

                        <p className={`max-w-[58ch] text-pretty text-sm text-zinc-300 sm:text-[15px] ${bodyLeading}`}>
                          {t(project.description)}
                        </p>

                        <div
                          key={activeTab}
                          id={tabPanelId}
                          role="tabpanel"
                          aria-labelledby={activeTab === 'impact' ? `tab-impact-${project.id}` : `tab-code-${project.id}`}
                          className="panel-enter"
                        >
                          {activeTab === 'impact' ? (
                            <ul className="space-y-2.5 sm:space-y-3">
                              {project.highlights[locale].map((h) => (
                                <li
                                  key={h}
                                  className={`flex items-start gap-2.5 text-sm text-zinc-200 sm:gap-3 sm:text-[15px] ${bodyLeading}`}
                                >
                                  <Check className="mt-1 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div dir="ltr" className="max-w-full overflow-hidden">
                              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-zinc-400">
                                <span className="truncate">{t(project.codeSnippet.label)}</span>
                                <button
                                  type="button"
                                  onClick={() => handleCopyCode(project.id, project.codeSnippet.code)}
                                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-[#09090B] px-3 py-1.5 text-xs text-zinc-200 transition hover:border-sky-400/50 hover:text-white md:min-h-[34px]"
                                >
                                  {copyState?.id === project.id && copyState.status === 'copied' ? (
                                    <>
                                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                                      <span>{t(STUDIO_COPY.copyUi.copied)}</span>
                                    </>
                                  ) : copyState?.id === project.id && copyState.status === 'failed' ? (
                                    <span className="text-amber-300">{t(STUDIO_COPY.copyUi.failed)}</span>
                                  ) : (
                                    <>
                                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                      <span>{t(STUDIO_COPY.copyUi.copy)}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-xs leading-6 text-zinc-200">
                                <code>{project.codeSnippet.code}</code>
                              </pre>
                              <div role="status" aria-live="polite" className="sr-only">
                                {copyState?.id === project.id
                                  ? copyState.status === 'copied'
                                    ? t(STUDIO_COPY.copyUi.copied)
                                    : t(STUDIO_COPY.copyUi.failed)
                                  : ''}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4 font-mono text-xs text-zinc-400">
                          <span dir="ltr">{project.stack.join(' · ')}</span>
                          <span className="text-zinc-400">{t(project.period)}</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* ==================== REQUIREMENTS -> PRODUCTION BLUEPRINT ==================== */}
            <section
              id="blueprint"
              ref={(el) => {
                sectionRefs.current.blueprint = el;
              }}
              data-nav="blueprint"
              className="scroll-mt-20 space-y-6 border-t border-white/[0.08] pt-14 sm:space-y-8"
            >
              <div className="space-y-2.5">
                <h2 className="text-balance font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                  {t(STUDIO_COPY.sectionHeaders.blueprintTitle)}
                </h2>
                <p className={`max-w-2xl text-pretty text-[15px] text-zinc-400 ${bodyLeading}`}>
                  {t(STUDIO_COPY.sectionHeaders.blueprintSub)}
                </p>
              </div>

              {/* Single-Bordered Blueprint Panel (Zero Nested Bordered Cards) */}
              <div className="eng-card space-y-5 rounded-2xl p-4 sm:space-y-6 sm:p-6 lg:p-7">
                <div className="flex flex-wrap gap-2">
                  {BLUEPRINT_SCENARIOS.map((sc) => {
                    const selected = activeBlueprint.id === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleSelectScenario(sc)}
                        className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-start text-xs font-medium transition md:min-h-[38px] ${
                          selected
                            ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                            : 'border-white/10 bg-[#09090B] text-zinc-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {t(sc.title)}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleBlueprintSubmit} className="space-y-2">
                  <label htmlFor="blueprint-req-input" className="block font-mono text-xs text-zinc-300">
                    {t(STUDIO_COPY.blueprintUi.inputLabel)}
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="blueprint-req-input"
                      type="text"
                      value={requirementInput}
                      onChange={(e) => {
                        setRequirementInput(e.target.value);
                        if (blueprintFeedback.kind !== 'idle') setBlueprintFeedback({ kind: 'idle' });
                      }}
                      placeholder={t(STUDIO_COPY.blueprintUi.placeholder)}
                      className="min-h-[44px] flex-1 rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-400 focus-visible:border-sky-400 focus-visible:ring-2 focus-visible:ring-sky-400 sm:px-4"
                    />
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                    >
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                      <span>{t(STUDIO_COPY.blueprintUi.submit)}</span>
                    </button>
                  </div>

                  {/* Explicit Honest Feedback for Empty / Unmatched / Matched Queries */}
                  <div role="status" aria-live="polite" className="min-h-[20px]">
                    {blueprintFeedback.kind === 'empty' && (
                      <p className="text-xs text-amber-300">{t(STUDIO_COPY.blueprintUi.emptyNotice)}</p>
                    )}
                    {blueprintFeedback.kind === 'fallback' && (
                      <p className="text-xs text-amber-300">
                        {t(STUDIO_COPY.blueprintUi.fallbackNotice)}
                      </p>
                    )}
                    {blueprintFeedback.kind === 'matched' && blueprintFeedback.keywords.length > 0 && (
                      <p className="font-mono text-xs text-sky-300">
                        {t(STUDIO_COPY.blueprintUi.matchedPrefix)} {blueprintFeedback.keywords.join(', ')}
                      </p>
                    )}
                  </div>
                </form>

                {/* Hairline-Divided 2x2 Architecture Grid (No Nested Boxes) */}
                <div
                  key={activeBlueprint.id}
                  className="panel-enter grid border-t border-white/[0.08] pt-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-6"
                >
                  <div className="border-b border-white/[0.08] pb-4 sm:pb-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? 'الوحدات والمعمارية' : 'Bounded Contexts & Services'}</span>
                    </div>
                    <p className={`mt-2 text-pretty text-sm text-zinc-300 ${bodyLeading}`}>
                      {t(activeBlueprint.boundedContexts)}
                    </p>
                  </div>

                  <div className="border-b border-white/[0.08] py-4 sm:pb-5 sm:pt-0">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                      <Database className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? 'قاعدة البيانات والتزامن' : 'Database & Concurrency'}</span>
                    </div>
                    <p className={`mt-2 text-pretty text-sm text-zinc-300 ${bodyLeading}`}>
                      {t(activeBlueprint.databaseStrategy)}
                    </p>
                  </div>

                  <div className="border-b border-white/[0.08] py-4 sm:border-b-0 sm:py-0">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                      <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? 'تكامل الذكاء الاصطناعي وRAG' : 'AI & RAG Integration'}</span>
                    </div>
                    <p className={`mt-2 text-pretty text-sm text-zinc-300 ${bodyLeading}`}>
                      {t(activeBlueprint.aiRagIntegration)}
                    </p>
                  </div>

                  <div className="pt-4 sm:pt-0">
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isAr ? 'ضمانات الإنتاج' : 'Production Guarantees'}</span>
                    </div>
                    <p className={`mt-2 text-pretty text-sm text-zinc-300 ${bodyLeading}`}>
                      {t(activeBlueprint.productionGuarantees)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4 sm:gap-2.5 sm:pt-5">
                  <span className="font-mono text-xs text-zinc-400">
                    {isAr ? 'مُثبت في أعمالي:' : 'Proven in my work:'}
                  </span>
                  {activeBlueprint.provenProjects.map((p) => (
                    <button
                      key={p.systemId}
                      type="button"
                      onClick={() => {
                        syncStageToSystem(p.systemId, { manual: true });
                        scrollTo(p.scrollTargetKey);
                      }}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/50 hover:text-white md:min-h-[36px]"
                    >
                      <span className="whitespace-nowrap font-semibold text-sky-300">{t(p.name)}</span>
                      <span className="text-zinc-500" aria-hidden="true">
                        —
                      </span>
                      <span>{t(p.proof)}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* ==================== TECHNICAL STACK, CREDENTIALS & CONTACT ==================== */}
            <section
              id="skills"
              ref={(el) => {
                sectionRefs.current.skills = el;
              }}
              data-nav="skills"
              className="scroll-mt-20 space-y-6 border-t border-white/[0.08] pt-14 sm:space-y-8"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {t(STUDIO_COPY.sectionHeaders.skillsTitle)}
              </h2>

              {/* Calm 2-Tier Stack Architecture (Replaces 47 Flat Pills) */}
              <div className="eng-card divide-y divide-white/[0.08] rounded-2xl p-5 sm:p-6">
                <div className="pb-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                    {t(SKILL_TIERS.coreLabel)}
                  </h3>
                  <div className="mt-4 grid gap-5 sm:grid-cols-2">
                    {SKILL_TIERS.coreGroups.map((grp) => (
                      <div key={grp.label.en} className="space-y-1.5">
                        <div className="text-sm font-semibold text-zinc-100">{t(grp.label)}</div>
                        <div dir="ltr" className="font-mono text-xs font-medium text-sky-300">
                          {grp.primary}
                        </div>
                        <p className={`text-pretty text-xs text-zinc-400 ${isAr ? 'leading-6' : 'leading-5'}`}>
                          {t(grp.detail)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                    {t(SKILL_TIERS.supportingLabel)}
                  </h3>
                  <dl className="mt-4 divide-y divide-white/[0.06]">
                    {SKILL_TIERS.supportingRows.map((row) => (
                      <div
                        key={row.category.en}
                        className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                      >
                        <dt className="shrink-0 text-xs font-medium text-zinc-200">{t(row.category)}</dt>
                        <dd dir="ltr" className="text-pretty font-mono text-xs leading-relaxed text-zinc-400 sm:text-end">
                          {row.items}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="eng-card space-y-4 rounded-2xl p-5 sm:p-6">
                <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? 'التعليم والشهادات' : 'Education & Certification'}</span>
                </h3>
                <div className="divide-y divide-white/[0.08]">
                  {STUDIO_COPY.educationItems.map((edu) => (
                    <div
                      key={edu.title.en}
                      className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2"
                    >
                      <span className={`text-sm font-medium text-zinc-200 sm:text-[15px] ${bodyLeading}`}>
                        {t(edu.title)}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-zinc-400">{t(edu.date)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Banner with Clickable Email & Phone + Conversion Reassurance */}
              <div
                ref={contactBannerRef}
                className="eng-card eng-card-active flex flex-col justify-between gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-7"
              >
                <div className="space-y-3">
                  <h3 className={`font-display text-lg font-semibold text-zinc-50 sm:text-xl ${isAr ? 'leading-9' : 'leading-snug'}`}>
                    {t(STUDIO_COPY.contactBannerTitle)}
                  </h3>
                  <div dir="ltr" className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-zinc-300">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 break-all transition hover:text-sky-300"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300 transition hover:border-sky-400/50 hover:text-white"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">{t(STUDIO_COPY.copyUi.copied)}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                          <span>{t(STUDIO_COPY.copyUi.copy)}</span>
                        </>
                      )}
                    </button>
                    <a
                      href={PROFILE.phoneHref}
                      className="inline-flex min-h-[36px] items-center gap-1.5 transition hover:text-sky-300"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                      <span>{PROFILE.phone}</span>
                    </a>
                    <span role="status" aria-live="polite" className="sr-only">
                      {emailCopied ? t(STUDIO_COPY.copyUi.copied) : ''}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-zinc-400">{t(STUDIO_COPY.availabilityNote)}</div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={WHATSAPP_URLS[locale]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:flex-none"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 sm:flex-none"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{t(STUDIO_COPY.contactBtn)}</span>
                  </a>
                </div>
              </div>
            </section>
          </div>

          {/* SINGLE WebGL Stage:
              - Desktop (>=1024px): sticky right 5-column showcase
              - Mobile (<1024px): order-2 below content behind tap-to-load card so Experience comes first */}
          <aside
            id="stage-3d"
            ref={(el) => {
              sectionRefs.current['stage-3d'] = el;
            }}
            aria-label={t(STUDIO_COPY.stageUi.ariaLabel)}
            className="scroll-mt-20 order-2 border-t border-white/[0.08] lg:sticky lg:top-[65px] lg:col-span-5 lg:h-[calc(100vh-65px)] lg:border-s lg:border-t-0"
          >
            <StudioStageLoader
              activeTarget={stageTarget}
              titleLabel={stageTitle}
              subtitleLabel={stageSub}
              isBlueprintSynced={isBlueprintSynced}
              locale={locale}
              forceMount={forceMount3D}
              onQuickSelect={handleStageQuickSelect}
            />
          </aside>
        </div>
      </main>

      {/* ==================== SEMANTIC FOOTER ==================== */}
      <footer className="border-t border-white/[0.08] bg-[#09090B]">
        <div className="mx-auto flex max-w-[1540px] flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div className="space-y-1">
            <div className="font-display text-sm font-semibold text-zinc-200">{t(STUDIO_COPY.name)}</div>
            <div className="font-mono text-xs text-zinc-400">
              taha-shabaan.online · {t(STUDIO_COPY.availabilityNote)}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="inline-flex min-h-[40px] items-center text-zinc-300 transition hover:text-white"
            >
              CV PDF
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center text-zinc-300 transition hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center text-zinc-300 transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[40px] items-center text-zinc-300 transition hover:text-white"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      <FloatingWhatsAppButton locale={locale} visible={!heroInView && !contactInView} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => {
          setCmdOpen(false);
          requestAnimationFrame(() => cmdBtnRef.current?.focus());
        }}
        locale={locale}
        onNavigate={scrollTo}
        onInspectSystem={handleInspectIn3D}
        onToggleLocale={() => setLocale((l) => (l === 'en' ? 'ar' : 'en'))}
        onCopyEmail={handleCopyEmail}
      />
      <VideoCvModal
        open={videoOpen}
        initialTime={videoTime}
        onClose={(currentTime) => {
          setVideoTime(currentTime);
          setVideoOpen(false);
          requestAnimationFrame(() => heroVideoBtnRef.current?.focus());
        }}
        locale={locale}
      />
    </div>
  );
}
