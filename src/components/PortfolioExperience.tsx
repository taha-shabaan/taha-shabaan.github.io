'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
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
  Play,
  ShieldCheck,
  Terminal,
  User,
  X,
} from 'lucide-react';
import {
  BILINGUAL_SKILL_GROUPS,
  BLUEPRINT_SCENARIOS,
  BlueprintScenario,
  EXPERIENCE_ITEMS,
  Locale,
  matchBlueprintScenario,
  PROFILE,
  SHOWCASE_PROJECTS,
  STAGE_METADATA,
  STUDIO_COPY,
  SystemId,
  WHATSAPP_URL,
} from '@/data/portfolioData';
import { StudioStageLoader } from '@/components/three/StudioStageLoader';
import type { StudioStageTarget } from '@/components/three/StudioStage3D';
import { VideoCvModal } from '@/components/VideoCvModal';
import { FloatingWhatsAppButton } from '@/components/FloatingWhatsAppButton';
import { SpotlightCard } from '@/components/SpotlightCard';

type SectionAnchor = 'intro' | 'experience' | 'projects' | 'blueprint' | 'skills';
type ProjectTab = 'impact' | 'code';

export function PortfolioExperience() {
  const [locale, setLocale] = useState<Locale>('en');
  const [videoOpen, setVideoOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [stageTarget, setStageTarget] = useState<StudioStageTarget>('namy');
  const [stageTitle, setStageTitle] = useState<string>('SYS-01 — Namy');
  const [stageSub, setStageSub] = useState<string>('Go DDD · 8 Core Modules · 180+ Endpoints');
  const [isBlueprintSynced, setIsBlueprintSynced] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<SectionAnchor>('intro');

  const [projectTabs, setProjectTabs] = useState<Record<string, ProjectTab>>({
    namy: 'impact',
    genzapp: 'impact',
    leopard: 'impact',
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [requirementInput, setRequirementInput] = useState('');
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintScenario>(BLUEPRINT_SCENARIOS[0]);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const isAr = locale === 'ar';
  const t = (text: { en: string; ar: string }) => text[locale];
  const bodyLeading = isAr ? 'leading-[1.95]' : 'leading-[1.75]';

  const syncStageToSystem = (
    systemId: SystemId,
    options?: { blueprintMode?: boolean; customTitle?: string; customSub?: string }
  ) => {
    const meta = STAGE_METADATA[systemId];
    setStageTarget(systemId);
    setStageTitle(options?.customTitle ?? `${meta.code} — ${meta.name}`);
    setStageSub(options?.customSub ?? meta.sub);
    setIsBlueprintSynced(Boolean(options?.blueprintMode));
  };

  const handleStageQuickSelect = (target: StudioStageTarget) => {
    if (target === 'hero' || target === 'skills') {
      setStageTarget(target);
      setStageTitle('00 — Production Systems & AI Core');
      setStageSub('Go · Node.js · TypeScript · PostgreSQL · Python');
      setIsBlueprintSynced(false);
    } else {
      syncStageToSystem(target);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const nav = entry.target.getAttribute('data-nav') as SectionAnchor | null;
          const sys = entry.target.getAttribute('data-system') as SystemId | null;

          if (nav) setActiveNav(nav);

          if (sys) {
            syncStageToSystem(sys);
          } else if (nav === 'blueprint') {
            syncStageToSystem(activeBlueprint.linkedSystemId, {
              blueprintMode: true,
              customTitle: `BLUEPRINT — ${activeBlueprint.title.en}`,
              customSub: activeBlueprint.recommendedStack.slice(0, 5).join(' · '),
            });
          } else if (nav === 'skills') {
            setStageTarget('skills');
            setStageTitle('04 — Technical Stack & Credentials');
            setStageSub('B.Sc. CS 2025 · GenAI Agents Bootcamp 2026');
            setIsBlueprintSynced(false);
          }
        }
      },
      { rootMargin: '-28% 0px -48% 0px', threshold: 0.05 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeBlueprint]);

  const scrollTo = (key: string) => {
    setMobileMenuOpen(false);
    sectionRefs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSelectScenario = (scenario: BlueprintScenario) => {
    setActiveBlueprint(scenario);
    setRequirementInput(scenario.promptExample[locale]);
    syncStageToSystem(scenario.linkedSystemId, {
      blueprintMode: true,
      customTitle: `BLUEPRINT — ${scenario.title.en}`,
      customSub: scenario.recommendedStack.slice(0, 5).join(' · '),
    });
  };

  const handleBlueprintSubmit = (e: FormEvent) => {
    e.preventDefault();
    const matched = matchBlueprintScenario(requirementInput);
    setActiveBlueprint(matched);
    syncStageToSystem(matched.linkedSystemId, {
      blueprintMode: true,
      customTitle: `BLUEPRINT — ${matched.title.en}`,
      customSub: matched.recommendedStack.slice(0, 5).join(' · '),
    });
  };

  const navItems = [
    ['intro', STUDIO_COPY.navChapters.intro],
    ['experience', STUDIO_COPY.navChapters.experience],
    ['projects', STUDIO_COPY.navChapters.projects],
    ['blueprint', STUDIO_COPY.navChapters.blueprint],
    ['skills', STUDIO_COPY.navChapters.skills],
  ] as const;

  return (
    <div className={`min-h-screen bg-[#09090B] text-zinc-100 ${isAr ? 'font-arabic' : ''}`}>
      {/* ==================== STICKY RESPONSIVE GLASS NAVBAR ==================== */}
      <header
        dir={isAr ? 'rtl' : 'ltr'}
        className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#09090B]/90 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1540px] items-center justify-between gap-2 px-4 py-3 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => scrollTo('intro')}
            className="flex min-h-[40px] items-center gap-2.5 text-left"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 font-mono text-xs font-semibold text-sky-200">
              TS
            </span>
            <span className="font-display text-sm font-semibold text-zinc-100">
              {t(STUDIO_COPY.name)}
            </span>
          </button>

          {/* Desktop & Tablet Nav (>=768px) */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => scrollTo(key)}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition ${
                  activeNav === key
                    ? 'bg-white/[0.09] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                {t(label)}
              </button>
            ))}
          </nav>

          {/* Right Controls: PDF + EN/AR + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="hidden min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/40 hover:text-white md:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              CV PDF
            </a>

            <button
              type="button"
              onClick={() => setLocale((l) => (l === 'en' ? 'ar' : 'en'))}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5 text-sky-400" />
              {isAr ? 'EN' : 'العربية'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111319] text-zinc-200 transition hover:border-sky-400/40 hover:text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Slide-Down Mobile Menu Drawer (<768px) */}
        {mobileMenuOpen && (
          <div className="border-t border-white/[0.08] bg-[#0b0d13]/98 px-4 pb-4 pt-3 shadow-2xl backdrop-blur-xl md:hidden">
            <nav className="grid grid-cols-2 gap-2">
              {navItems.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => scrollTo(key)}
                  className={`flex min-h-[44px] items-center justify-center rounded-xl border px-3 text-sm font-medium transition ${
                    activeNav === key
                      ? 'border-sky-400/40 bg-sky-500/15 text-sky-200'
                      : 'border-white/[0.08] bg-[#111319] text-zinc-200 hover:border-white/20'
                  }`}
                >
                  {t(label)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollTo('stage-3d')}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 text-sm font-medium text-sky-300"
              >
                {isAr ? 'العرض ثلاثي الأبعاد' : '3D Simulator'}
              </button>
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
              <a
                href="/Taha_Shabaan_Software_Engineer.pdf"
                download
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-sky-500 px-3 text-xs font-semibold text-zinc-950"
              >
                <Download className="h-4 w-4" />
                {t(STUDIO_COPY.downloadPdfCta)}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 text-xs font-semibold text-emerald-200"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                {isAr ? 'واتساب مباشر' : 'WhatsApp'}
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ==================== 00 · FULL-WIDTH RESPONSIVE HERO ==================== */}
      <section
        ref={(el) => { sectionRefs.current.intro = el; }}
        data-nav="intro"
        dir={isAr ? 'rtl' : 'ltr'}
        className="relative overflow-hidden border-b border-white/[0.08]"
      >
        <div className="hero-dot-grid pointer-events-none absolute inset-0" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 72% 20%, rgba(56,189,248,0.10), transparent 65%), radial-gradient(ellipse 50% 45% at 22% 15%, rgba(99,102,241,0.09), transparent 65%)',
          }}
        />

        <div className="relative mx-auto max-w-[1540px] px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left (7 cols) */}
            <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-7">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-[#111319]/90 px-3 py-1.5 text-[11px] text-zinc-300 shadow-sm sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="truncate">{t(STUDIO_COPY.statusPill)}</span>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl xl:text-6xl">
                  <span className="bg-gradient-to-r from-white via-zinc-100 to-sky-300 bg-clip-text text-transparent">
                    {t(STUDIO_COPY.heroHeadlineMain)}
                  </span>
                </h1>
                <p className={`text-base font-medium text-zinc-300 sm:text-xl ${isAr ? 'leading-[1.7]' : 'leading-[1.45]'}`}>
                  {t(STUDIO_COPY.heroHeadlineSub)}
                </p>
                <div dir="ltr" className="font-mono text-[11px] text-sky-400/90 sm:text-xs">
                  {STUDIO_COPY.badge.en}
                </div>
              </div>

              {/* Verbatim About Me Card */}
              <SpotlightCard className="eng-card eng-card-active rounded-2xl p-4 sm:p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-400">
                  <User className="h-3.5 w-3.5" />
                  <span>{t(STUDIO_COPY.aboutMeLabel)}</span>
                </div>
                <p className={`mt-2.5 text-[15px] text-zinc-200 sm:mt-3 sm:text-base ${bodyLeading}`}>
                  {t(STUDIO_COPY.aboutMeVerbatim)}
                </p>
              </SpotlightCard>

              {/* Touch-Friendly Action Buttons (>=44px tap height) */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1 sm:gap-3">
                <a
                  href="/Taha_Shabaan_Software_Engineer.pdf"
                  download
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-sky-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_8px_24px_-8px_rgba(56,189,248,0.55)] transition hover:brightness-110 sm:flex-none"
                >
                  <Download className="h-4 w-4" />
                  {t(STUDIO_COPY.downloadPdfCta)}
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:text-white sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  {isAr ? 'واتساب مباشر' : 'WhatsApp'}
                </a>

                <button
                  type="button"
                  onClick={() => scrollTo('blueprint')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#111319] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
                >
                  <Cpu className="h-4 w-4 text-sky-400" />
                  {t(STUDIO_COPY.blueprintCta)}
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3.5 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3.5 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                </a>
              </div>
            </div>

            {/* Hero Right (5 cols): Portrait + Face-Safe Video CV CTA */}
            <div className="min-w-0 lg:col-span-5">
              <SpotlightCard className="eng-card eng-card-lift group overflow-hidden rounded-2xl p-2 sm:p-2.5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-950">
                  <img
                    src="/media/taha-portrait.jpg"
                    alt={isAr ? 'صورة طه شعبان' : 'Taha Shabaan — AI Software Engineer'}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Gradient & overlaid CTA only on >=sm so small phone screens never cover Taha's face */}
                  <div className="hidden bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/20 to-transparent sm:absolute sm:inset-0 sm:block" />

                  <div className="hidden sm:absolute sm:inset-x-5 sm:bottom-4 sm:flex sm:flex-wrap sm:items-end sm:justify-between sm:gap-3">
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
                      onClick={() => setVideoOpen(true)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-xl transition hover:bg-zinc-200"
                    >
                      <Play className="h-3.5 w-3.5 fill-zinc-950" />
                      {t(STUDIO_COPY.watchVideoCta)}
                    </button>
                  </div>
                </div>

                {/* Clean below-image Video CV Bar on Small Phones (<640px) */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-2.5 pb-1.5 pt-3 sm:hidden">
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
                    onClick={() => setVideoOpen(true)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-md transition hover:bg-zinc-200"
                  >
                    <Play className="h-3.5 w-3.5 fill-zinc-950" />
                    {t(STUDIO_COPY.watchVideoCta)}
                  </button>
                </div>
              </SpotlightCard>
            </div>
          </div>

          {/* 4-Column Responsive KPI Bento Strip */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
            {STUDIO_COPY.kpis.map((kpi) => (
              <SpotlightCard key={kpi.value + kpi.label.en} className="eng-card eng-card-lift rounded-xl p-4 sm:p-5">
                <div className="bg-gradient-to-r from-white to-sky-300 bg-clip-text font-mono text-2xl font-bold text-transparent sm:text-3xl">
                  {kpi.value}
                </div>
                <div className={`mt-1.5 text-xs text-zinc-400 sm:mt-2 sm:text-[13px] ${isAr ? 'leading-6' : 'leading-5'}`}>
                  {t(kpi.label)}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== RESPONSIVE SPLIT: 3D FIRST ON MOBILE/IPAD, STICKY RIGHT ON LAPTOP/PC ==================== */}
      <div className="mx-auto grid max-w-[1540px] grid-cols-1 lg:grid-cols-12">
        {/* SINGLE WebGL Stage:
            - order-1 right below Hero on Mobile & Portrait iPad (<1024px)
            - order-2 sticky right column on Landscape iPad, Laptop & Ultrawide PC (>=1024px) */}
        <aside
          ref={(el) => { sectionRefs.current['stage-3d'] = el; }}
          className="order-1 border-b border-white/[0.08] lg:order-2 lg:sticky lg:top-[65px] lg:col-span-5 lg:h-[calc(100vh-65px)] lg:border-b-0 lg:border-l"
        >
          <StudioStageLoader
            activeTarget={stageTarget}
            titleLabel={stageTitle}
            subtitleLabel={stageSub}
            isBlueprintSynced={isBlueprintSynced}
            locale={locale}
            onQuickSelect={handleStageQuickSelect}
          />
        </aside>

        {/* Main Editorial Content (order-2 below 3D on mobile/iPad, order-1 left 7 cols on desktop) */}
        <main
          dir={isAr ? 'rtl' : 'ltr'}
          className="order-2 min-w-0 space-y-20 px-4 py-12 pb-28 sm:space-y-24 sm:px-8 lg:order-1 lg:col-span-7 lg:px-10 lg:py-14"
        >
          {/* 01 · Experience Timeline */}
          <section
            ref={(el) => { sectionRefs.current.experience = el; }}
            data-nav="experience"
            className="space-y-6 sm:space-y-8"
          >
            <div className="space-y-2.5 sm:space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.experienceEyebrow)}
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {t(STUDIO_COPY.sectionHeaders.experienceTitle)}
              </h2>
              <p className={`max-w-2xl text-[15px] text-zinc-400 ${bodyLeading}`}>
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
                  <div
                    key={exp.id}
                    ref={(el) => { sectionRefs.current[exp.id] = el; }}
                    data-nav="experience"
                    data-system={exp.linkedSystemId}
                    className="relative"
                  >
                    <span
                      className={`absolute top-6 h-3 w-3 rounded-full border-2 border-[#09090B] transition sm:top-7 ${
                        isAr ? '-right-[27px] sm:-right-[39px]' : '-left-[27px] sm:-left-[39px]'
                      } ${isSynced ? 'bg-sky-400 shadow-[0_0_12px_#38bdf8]' : 'bg-zinc-600'}`}
                    />

                    <SpotlightCard
                      onMouseEnter={() => syncStageToSystem(exp.linkedSystemId)}
                      onClick={() => syncStageToSystem(exp.linkedSystemId)}
                      className={`eng-card eng-card-lift cursor-pointer rounded-2xl p-4 sm:p-6 lg:p-7 ${
                        isSynced ? 'eng-card-active' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Briefcase className="h-4 w-4 shrink-0 text-sky-400" />
                            <h3 className="font-display text-lg font-semibold text-zinc-50 sm:text-xl">
                              {t(exp.company)}
                            </h3>
                          </div>
                          <div className="text-xs font-medium text-zinc-300 sm:text-sm">
                            {t(exp.role)} <span className="text-zinc-500">· {t(exp.employmentType)}</span>
                          </div>
                        </div>

                        <span className="rounded-md border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-zinc-300 sm:px-3 sm:text-xs">
                          {t(exp.period)}
                        </span>
                      </div>

                      <p className={`mt-3.5 text-sm text-zinc-400 sm:mt-4 sm:text-[15px] ${bodyLeading}`}>
                        {t(exp.summary)}
                      </p>

                      <ul className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
                        {exp.deliverables[locale].map((item) => (
                          <li key={item} className={`flex items-start gap-2.5 text-sm text-zinc-200 sm:gap-3 sm:text-[15px] ${bodyLeading}`}>
                            <Check className="mt-1.5 h-4 w-4 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div dir="ltr" className="mt-5 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-[#09090B] px-2 py-1 font-mono text-[11px] text-zinc-300 sm:px-2.5 sm:text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 02 · Selected Production Systems (Namy, GenZ, Leopard) */}
          <section
            ref={(el) => { sectionRefs.current.projects = el; }}
            data-nav="projects"
            className="space-y-6 border-t border-white/[0.08] pt-12 sm:space-y-8 sm:pt-14"
          >
            <div className="space-y-2.5 sm:space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.projectsEyebrow)}
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {t(STUDIO_COPY.sectionHeaders.projectsTitle)}
              </h2>
              <p className={`max-w-2xl text-[15px] text-zinc-400 ${bodyLeading}`}>
                {t(STUDIO_COPY.sectionHeaders.projectsSub)}
              </p>
            </div>

            <div className="space-y-8 sm:space-y-10">
              {SHOWCASE_PROJECTS.map((project) => {
                const isFocused = stageTarget === project.id && !isBlueprintSynced;
                const activeTab: ProjectTab = projectTabs[project.id] ?? 'impact';

                return (
                  <article
                    key={project.id}
                    ref={(el) => { sectionRefs.current[`proj-${project.id}`] = el; }}
                    data-nav="projects"
                    data-system={project.id}
                  >
                    <SpotlightCard
                      className={`eng-card eng-card-lift overflow-hidden rounded-2xl ${
                        isFocused ? 'eng-card-active' : ''
                      }`}
                    >
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={() => syncStageToSystem(project.id)}
                        onClick={() => syncStageToSystem(project.id)}
                        className="group relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#09090B]"
                      >
                        <img
                          src={project.imagePath}
                          alt={`${project.name} — ${project.tagline.en}`}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/92 via-transparent to-transparent" />
                        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-5 sm:bottom-4">
                          <span className="rounded-md border border-white/10 bg-[#09090B]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-300 backdrop-blur sm:px-3 sm:text-xs">
                            {project.code} · {t(project.headlineMetric)}
                          </span>

                          {project.linkLabel && (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-950 shadow-md transition group-hover:bg-zinc-200 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs">
                              {t(project.linkLabel)}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                      </a>

                      <div className="space-y-4 p-4 sm:space-y-5 sm:p-6 lg:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-mono text-[11px] text-zinc-400 sm:text-xs">
                              {t(project.category)}
                            </div>
                            <h3 className="font-display text-xl font-bold text-zinc-50 sm:text-2xl">
                              {project.name}
                            </h3>
                          </div>

                          <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#09090B] p-1">
                            <button
                              type="button"
                              onClick={() => setProjectTabs((prev) => ({ ...prev, [project.id]: 'impact' }))}
                              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                                activeTab === 'impact'
                                  ? 'bg-white/10 text-white'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              <ListChecks className="h-3.5 w-3.5 text-sky-400" />
                              {isAr ? 'الإنجازات' : 'Impact'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setProjectTabs((prev) => ({ ...prev, [project.id]: 'code' }))}
                              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                                activeTab === 'code'
                                  ? 'bg-white/10 text-white'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              <Code2 className="h-3.5 w-3.5 text-sky-400" />
                              {isAr ? 'الكود' : 'Code'}
                            </button>
                          </div>
                        </div>

                        <p className={`text-sm text-zinc-300 sm:text-[15px] ${bodyLeading}`}>
                          {t(project.description)}
                        </p>

                        {activeTab === 'impact' ? (
                          <ul className="space-y-2.5 sm:space-y-3">
                            {project.highlights[locale].map((h) => (
                              <li key={h} className={`flex items-start gap-2.5 text-sm text-zinc-200 sm:gap-3 sm:text-[15px] ${bodyLeading}`}>
                                <Check className="mt-1.5 h-4 w-4 shrink-0 text-sky-400" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div dir="ltr" className="max-w-full overflow-hidden">
                            <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                              <span className="truncate">{project.codeSnippet.label}</span>
                              <button
                                type="button"
                                onClick={() => handleCopyCode(project.id, project.codeSnippet.code)}
                                className="inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-md border border-white/10 bg-[#09090B] px-2.5 py-1 text-[11px] text-zinc-300 transition hover:border-sky-400/40 hover:text-white"
                              >
                                {copiedId === project.id ? (
                                  <>
                                    <Check className="h-3 w-3 text-emerald-400" /> Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" /> Copy
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#09090B] p-3.5 font-mono text-[11px] leading-6 text-zinc-200 sm:p-4 sm:text-xs">
                              <code>{project.codeSnippet.code}</code>
                            </pre>
                          </div>
                        )}

                        <div dir="ltr" className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/[0.08] bg-[#09090B] px-2 py-1 font-mono text-[11px] text-zinc-300 sm:px-2.5 sm:text-xs"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="font-mono text-xs text-zinc-500">{t(project.period)}</span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 03 · Requirements -> Production Blueprint */}
          <section
            ref={(el) => { sectionRefs.current.blueprint = el; }}
            data-nav="blueprint"
            className="space-y-6 border-t border-white/[0.08] pt-12 sm:space-y-8 sm:pt-14"
          >
            <div className="space-y-2.5 sm:space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.blueprintEyebrow)}
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {t(STUDIO_COPY.sectionHeaders.blueprintTitle)}
              </h2>
              <p className={`max-w-2xl text-[15px] text-zinc-400 ${bodyLeading}`}>
                {t(STUDIO_COPY.sectionHeaders.blueprintSub)}
              </p>
            </div>

            <SpotlightCard className="eng-card eng-card-active space-y-5 rounded-2xl p-4 sm:space-y-6 sm:p-6 lg:p-7">
              <div className="flex flex-wrap gap-2">
                {BLUEPRINT_SCENARIOS.map((sc) => {
                  const selected = activeBlueprint.id === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectScenario(sc)}
                      className={`min-h-[38px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition sm:px-3.5 ${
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

              <form onSubmit={handleBlueprintSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={requirementInput}
                  onChange={(e) => setRequirementInput(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اكتب متطلب مشروع (مثال: حجز طبي مع RAG، نظام ERP بلغة Go، شحن Bosta)...'
                      : 'Enter a requirement (e.g. "Go ERP inventory", "Medical RAG", "Iyzico webhooks")...'
                  }
                  className="min-h-[44px] flex-1 rounded-lg border border-white/10 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-sky-400/60 focus:outline-none sm:px-4"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  <Terminal className="h-4 w-4" />
                  {isAr ? 'توليد المعمارية' : 'Map Blueprint'}
                </button>
              </form>

              <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <Layers className="h-3.5 w-3.5" />
                    {isAr ? 'الوحدات والمعمارية' : 'Bounded Contexts & Services'}
                  </div>
                  <p className={`mt-2 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.boundedContexts)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <Database className="h-3.5 w-3.5" />
                    {isAr ? 'قاعدة البيانات والتزامن' : 'Database & Concurrency'}
                  </div>
                  <p className={`mt-2 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.databaseStrategy)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <Cpu className="h-3.5 w-3.5" />
                    {isAr ? 'تكامل الذكاء الاصطناعي وRAG' : 'AI & RAG Integration'}
                  </div>
                  <p className={`mt-2 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.aiRagIntegration)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {isAr ? 'ضمانات الإنتاج' : 'Production Guarantees'}
                  </div>
                  <p className={`mt-2 text-sm text-zinc-300 ${bodyLeading}`}>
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
                      syncStageToSystem(p.systemId);
                      scrollTo(p.scrollTargetKey);
                    }}
                    className="inline-flex min-h-[36px] flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
                  >
                    <strong className="text-sky-300">{p.name}</strong>
                    <span className="text-zinc-600">·</span>
                    <span>{t(p.proof)}</span>
                  </button>
                ))}
              </div>
            </SpotlightCard>
          </section>

          {/* 04 · Skills, Education & Contact */}
          <section
            ref={(el) => { sectionRefs.current.skills = el; }}
            data-nav="skills"
            className="space-y-6 border-t border-white/[0.08] pt-12 sm:space-y-8 sm:pt-14"
          >
            <div className="space-y-2.5 sm:space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.skillsEyebrow)}
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                {t(STUDIO_COPY.sectionHeaders.skillsTitle)}
              </h2>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              {BILINGUAL_SKILL_GROUPS.map((grp) => (
                <SpotlightCard key={grp.group.en} className="eng-card eng-card-lift rounded-xl p-4 sm:p-5">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                    {t(grp.group)}
                  </div>
                  <div dir="ltr" className="mt-3 flex flex-wrap gap-1.5 sm:mt-3.5 sm:gap-2">
                    {grp.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.08] bg-[#09090B] px-2 py-1 font-mono text-[11px] text-zinc-300 sm:px-2.5 sm:text-xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <SpotlightCard className="eng-card space-y-4 rounded-xl p-4 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Award className="h-4 w-4" />
                {isAr ? 'التعليم والشهادات' : 'Education & Certification'}
              </div>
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
            </SpotlightCard>

            <SpotlightCard className="eng-card eng-card-active flex flex-col justify-between gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
              <div className="space-y-2.5 sm:space-y-3">
                <h3 className={`font-display text-lg font-semibold text-zinc-50 sm:text-xl ${isAr ? 'leading-9' : 'leading-snug'}`}>
                  {t(STUDIO_COPY.contactBannerTitle)}
                </h3>
                <div dir="ltr" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 break-all">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" /> {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-sky-400" /> {PROFILE.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 sm:flex-none"
                >
                  <MessageCircle className="h-4 w-4" /> {isAr ? 'واتساب' : 'WhatsApp'}
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-sky-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:brightness-110 sm:flex-none"
                >
                  <Mail className="h-4 w-4" /> {t(STUDIO_COPY.contactBtn)}
                </a>
              </div>
            </SpotlightCard>
          </section>
        </main>
      </div>

      <FloatingWhatsAppButton locale={locale} />
      <VideoCvModal open={videoOpen} onClose={() => setVideoOpen(false)} locale={locale} />
    </div>
  );
}
