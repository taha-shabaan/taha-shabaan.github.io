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
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Terminal,
  User,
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
      { rootMargin: '-30% 0px -48% 0px', threshold: 0.05 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [activeBlueprint]);

  const scrollTo = (key: string) => {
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

  return (
    <div className={`min-h-screen bg-[#09090B] text-zinc-100 ${isAr ? 'font-arabic' : ''}`}>
      {/* Sticky Full-Width Glass Navbar */}
      <header
        dir={isAr ? 'rtl' : 'ltr'}
        className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#09090B]/85 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-[1460px] flex-wrap items-center justify-between gap-3 px-6 py-3.5 sm:px-10">
          <button
            type="button"
            onClick={() => scrollTo('intro')}
            className="flex items-center gap-3 text-left"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 font-mono text-xs font-semibold text-sky-200">
              TS
            </span>
            <span className="font-display text-sm font-semibold text-zinc-100">
              {t(STUDIO_COPY.name)}
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {(
              [
                ['intro', STUDIO_COPY.navChapters.intro],
                ['experience', STUDIO_COPY.navChapters.experience],
                ['projects', STUDIO_COPY.navChapters.projects],
                ['blueprint', STUDIO_COPY.navChapters.blueprint],
                ['skills', STUDIO_COPY.navChapters.skills],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => scrollTo(key)}
                className={`rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition ${
                  activeNav === key
                    ? 'bg-white/[0.09] text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
                }`}
              >
                {t(label)}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/Taha_Shabaan_Software_Engineer.pdf"
              download
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/40 hover:text-white sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              CV PDF
            </a>
            <button
              type="button"
              onClick={() => setLocale((l) => (l === 'en' ? 'ar' : 'en'))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3 py-1.5 font-mono text-xs font-medium text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5 text-sky-400" />
              {isAr ? 'EN' : 'العربية'}
            </button>
          </div>
        </div>
      </header>

      {/* 00 · Full-Width Cinematic Studio Hero */}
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

        <div className="relative mx-auto max-w-[1460px] px-6 py-12 sm:px-10 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111319]/90 px-3.5 py-1.5 text-xs text-zinc-300 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>{t(STUDIO_COPY.statusPill)}</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
                  <span className="bg-gradient-to-r from-white via-zinc-100 to-sky-300 bg-clip-text text-transparent">
                    {t(STUDIO_COPY.heroHeadlineMain)}
                  </span>
                </h1>
                <p className={`text-lg font-medium text-zinc-300 sm:text-xl ${isAr ? 'leading-[1.7]' : 'leading-[1.45]'}`}>
                  {t(STUDIO_COPY.heroHeadlineSub)}
                </p>
                <div dir="ltr" className="font-mono text-xs text-sky-400/90">
                  {STUDIO_COPY.badge.en}
                </div>
              </div>

              <SpotlightCard className="eng-card eng-card-active rounded-2xl p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-sky-400">
                  <User className="h-3.5 w-3.5" />
                  <span>{t(STUDIO_COPY.aboutMeLabel)}</span>
                </div>
                <p className={`mt-3 text-[15px] text-zinc-200 sm:text-base ${bodyLeading}`}>
                  {t(STUDIO_COPY.aboutMeVerbatim)}
                </p>
              </SpotlightCard>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="/Taha_Shabaan_Software_Engineer.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-sky-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_8px_24px_-8px_rgba(56,189,248,0.55)] transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  {t(STUDIO_COPY.downloadPdfCta)}
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  {isAr ? 'واتساب مباشر' : 'WhatsApp'}
                </a>

                <button
                  type="button"
                  onClick={() => scrollTo('blueprint')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111319] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
                >
                  <Cpu className="h-4 w-4 text-sky-400" />
                  {t(STUDIO_COPY.blueprintCta)}
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3.5 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111319] px-3.5 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-white/25 hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="eng-card eng-card-lift group overflow-hidden rounded-2xl p-2.5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-950">
                  <img
                    src="/media/taha-portrait.jpg"
                    alt={isAr ? 'صورة طه شعبان' : 'Taha Shabaan — AI Software Engineer'}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/95 via-[#09090B]/20 to-transparent" />

                  <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-3">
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
                      className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 shadow-xl transition hover:bg-zinc-200"
                    >
                      <Play className="h-3.5 w-3.5 fill-zinc-950" />
                      {t(STUDIO_COPY.watchVideoCta)}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STUDIO_COPY.kpis.map((kpi) => (
              <SpotlightCard key={kpi.value + kpi.label.en} className="eng-card eng-card-lift rounded-xl p-5">
                <div className="bg-gradient-to-r from-white to-sky-300 bg-clip-text font-mono text-3xl font-bold text-transparent">
                  {kpi.value}
                </div>
                <div className={`mt-2 text-xs text-zinc-400 sm:text-[13px] ${isAr ? 'leading-6' : 'leading-5'}`}>
                  {t(kpi.label)}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 55/45 Interactive Split Below Hero */}
      <div className="mx-auto grid max-w-[1460px] grid-cols-1 lg:grid-cols-12">
        <main
          dir={isAr ? 'rtl' : 'ltr'}
          className="space-y-24 px-6 py-14 pb-28 sm:px-10 lg:col-span-7"
        >
          {/* 01 · Experience Timeline */}
          <section
            ref={(el) => { sectionRefs.current.experience = el; }}
            data-nav="experience"
            className="space-y-8"
          >
            <div className="space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.experienceEyebrow)}
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                {t(STUDIO_COPY.sectionHeaders.experienceTitle)}
              </h2>
              <p className={`max-w-2xl text-[15px] text-zinc-400 ${bodyLeading}`}>
                {t(STUDIO_COPY.sectionHeaders.experienceSub)}
              </p>
            </div>

            <div
              className={`relative space-y-6 ${
                isAr ? 'border-r border-white/10 pr-6 sm:pr-8' : 'border-l border-white/10 pl-6 sm:pl-8'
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
                      className={`absolute top-7 h-3 w-3 rounded-full border-2 border-[#09090B] transition ${
                        isAr ? '-right-[31px] sm:-right-[39px]' : '-left-[31px] sm:-left-[39px]'
                      } ${isSynced ? 'bg-sky-400 shadow-[0_0_12px_#38bdf8]' : 'bg-zinc-600'}`}
                    />

                    <SpotlightCard
                      onMouseEnter={() => syncStageToSystem(exp.linkedSystemId)}
                      onClick={() => syncStageToSystem(exp.linkedSystemId)}
                      className={`eng-card eng-card-lift cursor-pointer rounded-2xl p-6 sm:p-7 ${
                        isSynced ? 'eng-card-active' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2.5">
                            <Briefcase className="h-4 w-4 text-sky-400" />
                            <h3 className="font-display text-xl font-semibold text-zinc-50">
                              {t(exp.company)}
                            </h3>
                          </div>
                          <div className="text-sm font-medium text-zinc-300">
                            {t(exp.role)} <span className="text-zinc-500">· {t(exp.employmentType)}</span>
                          </div>
                        </div>

                        <span className="rounded-md border border-white/10 bg-[#09090B] px-3 py-1 font-mono text-xs text-zinc-300">
                          {t(exp.period)}
                        </span>
                      </div>

                      <p className={`mt-4 text-[15px] text-zinc-400 ${bodyLeading}`}>
                        {t(exp.summary)}
                      </p>

                      <ul className="mt-5 space-y-3">
                        {exp.deliverables[locale].map((item) => (
                          <li key={item} className={`flex items-start gap-3 text-[15px] text-zinc-200 ${bodyLeading}`}>
                            <Check className="mt-1.5 h-4 w-4 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div dir="ltr" className="mt-6 flex flex-wrap gap-2">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300"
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
            className="space-y-8 border-t border-white/[0.08] pt-14"
          >
            <div className="space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.projectsEyebrow)}
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                {t(STUDIO_COPY.sectionHeaders.projectsTitle)}
              </h2>
              <p className={`max-w-2xl text-[15px] text-zinc-400 ${bodyLeading}`}>
                {t(STUDIO_COPY.sectionHeaders.projectsSub)}
              </p>
            </div>

            <div className="space-y-10">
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
                        <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md border border-white/10 bg-[#09090B]/90 px-3 py-1 font-mono text-xs font-medium text-sky-300 backdrop-blur">
                            {project.code} · {t(project.headlineMetric)}
                          </span>

                          {project.linkLabel && (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-mono text-xs font-semibold text-zinc-950 shadow-md transition group-hover:bg-zinc-200">
                              {t(project.linkLabel)}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                      </a>

                      <div className="space-y-5 p-6 sm:p-7">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="font-mono text-xs text-zinc-400">
                              {t(project.category)}
                            </div>
                            <h3 className="font-display text-2xl font-bold text-zinc-50">
                              {project.name}
                            </h3>
                          </div>

                          <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#09090B] p-1">
                            <button
                              type="button"
                              onClick={() => setProjectTabs((prev) => ({ ...prev, [project.id]: 'impact' }))}
                              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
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
                              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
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

                        <p className={`text-[15px] text-zinc-300 ${bodyLeading}`}>
                          {t(project.description)}
                        </p>

                        {activeTab === 'impact' ? (
                          <ul className="space-y-3">
                            {project.highlights[locale].map((h) => (
                              <li key={h} className={`flex items-start gap-3 text-[15px] text-zinc-200 ${bodyLeading}`}>
                                <Check className="mt-1.5 h-4 w-4 shrink-0 text-sky-400" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div dir="ltr">
                            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-400">
                              <span>{project.codeSnippet.label}</span>
                              <button
                                type="button"
                                onClick={() => handleCopyCode(project.id, project.codeSnippet.code)}
                                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#09090B] px-2 py-0.5 text-[11px] text-zinc-300 transition hover:border-sky-400/40 hover:text-white"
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
                            <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#09090B] p-4 font-mono text-xs leading-6 text-zinc-200">
                              <code>{project.codeSnippet.code}</code>
                            </pre>
                          </div>
                        )}

                        <div dir="ltr" className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300"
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
            className="space-y-8 border-t border-white/[0.08] pt-14"
          >
            <div className="space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.blueprintEyebrow)}
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                {t(STUDIO_COPY.sectionHeaders.blueprintTitle)}
              </h2>
              <p className={`max-w-2xl text-[15px] text-zinc-400 ${bodyLeading}`}>
                {t(STUDIO_COPY.sectionHeaders.blueprintSub)}
              </p>
            </div>

            <SpotlightCard className="eng-card eng-card-active space-y-6 rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap gap-2">
                {BLUEPRINT_SCENARIOS.map((sc) => {
                  const selected = activeBlueprint.id === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => handleSelectScenario(sc)}
                      className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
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
                      ? 'اكتب متطلب مشروع (مثال: حجز طبي مع RAG، نظام ERP بلغة Go، شحن Bosta، تسريع SQL)...'
                      : 'Enter a requirement (e.g. "Go ERP inventory", "Medical booking RAG", "Iyzico webhooks", "Bosta + S3")...'
                  }
                  className="flex-1 rounded-lg border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-sky-400/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  <Terminal className="h-4 w-4" />
                  {isAr ? 'توليد المعمارية' : 'Map Blueprint'}
                </button>
              </form>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <Layers className="h-3.5 w-3.5" />
                    {isAr ? 'الوحدات والمعمارية' : 'Bounded Contexts & Services'}
                  </div>
                  <p className={`mt-2.5 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.boundedContexts)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <Database className="h-3.5 w-3.5" />
                    {isAr ? 'قاعدة البيانات والتزامن' : 'Database & Concurrency'}
                  </div>
                  <p className={`mt-2.5 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.databaseStrategy)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <Cpu className="h-3.5 w-3.5" />
                    {isAr ? 'تكامل الذكاء الاصطناعي وRAG' : 'AI & RAG Integration'}
                  </div>
                  <p className={`mt-2.5 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.aiRagIntegration)}
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#09090B] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-sky-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {isAr ? 'ضمانات الإنتاج' : 'Production Guarantees'}
                  </div>
                  <p className={`mt-2.5 text-sm text-zinc-300 ${bodyLeading}`}>
                    {t(activeBlueprint.productionGuarantees)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5">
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-3 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-sky-400/40 hover:text-white"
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
            className="space-y-8 border-t border-white/[0.08] pt-14"
          >
            <div className="space-y-3">
              <div className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
                {t(STUDIO_COPY.sectionHeaders.skillsEyebrow)}
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
                {t(STUDIO_COPY.sectionHeaders.skillsTitle)}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {BILINGUAL_SKILL_GROUPS.map((grp) => (
                <SpotlightCard key={grp.group.en} className="eng-card eng-card-lift rounded-xl p-5">
                  <div className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                    {t(grp.group)}
                  </div>
                  <div dir="ltr" className="mt-3.5 flex flex-wrap gap-2">
                    {grp.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.08] bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>

            <SpotlightCard className="eng-card space-y-4 rounded-xl p-5 sm:p-6">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                <Award className="h-4 w-4" />
                {isAr ? 'التعليم والشهادات' : 'Education & Certification'}
              </div>
              <div className="divide-y divide-white/[0.08]">
                {STUDIO_COPY.educationItems.map((edu) => (
                  <div
                    key={edu.title.en}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0"
                  >
                    <span className={`text-[15px] font-medium text-zinc-200 ${bodyLeading}`}>
                      {t(edu.title)}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{t(edu.date)}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="eng-card eng-card-active flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7">
              <div className="space-y-3">
                <h3 className={`font-display text-xl font-semibold text-zinc-50 ${isAr ? 'leading-9' : 'leading-snug'}`}>
                  {t(STUDIO_COPY.contactBannerTitle)}
                </h3>
                <div dir="ltr" className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-sky-400" /> {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-sky-400" /> {PROFILE.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" /> {isAr ? 'واتساب' : 'WhatsApp'}
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-sky-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" /> {t(STUDIO_COPY.contactBtn)}
                </a>
              </div>
            </SpotlightCard>
          </section>
        </main>

        {/* Right Sticky 3D Simulator loaded cleanly with next/dynamic (ssr: false) */}
        <aside className="relative h-[500px] border-t border-white/[0.08] lg:sticky lg:top-[65px] lg:col-span-5 lg:h-[calc(100vh-65px)] lg:border-l lg:border-t-0">
          <StudioStageLoader
            activeTarget={stageTarget}
            titleLabel={stageTitle}
            subtitleLabel={stageSub}
            isBlueprintSynced={isBlueprintSynced}
            locale={locale}
            onQuickSelect={handleStageQuickSelect}
          />
        </aside>
      </div>

      <FloatingWhatsAppButton locale={locale} />
      <VideoCvModal open={videoOpen} onClose={() => setVideoOpen(false)} locale={locale} />
    </div>
  );
}
