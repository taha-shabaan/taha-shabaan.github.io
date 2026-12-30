export type SystemId = 'namy' | 'refund' | 'mednet' | 'genzapp' | 'leopard';
export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ExperienceItem {
  id: string;
  company: LocalizedText;
  role: LocalizedText;
  employmentType: LocalizedText;
  period: LocalizedText;
  linkedSystemId: SystemId;
  summary: LocalizedText;
  deliverables: { en: string[]; ar: string[] };
  stack: string[];
}

export interface ShowcaseProject {
  id: SystemId;
  code: string;
  name: string;
  tagline: LocalizedText;
  category: LocalizedText;
  period: LocalizedText;
  imagePath: string;
  externalUrl: string;
  linkLabel: LocalizedText;
  headlineMetric: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  stack: string[];
  codeSnippet: {
    label: LocalizedText;
    language: string;
    code: string;
  };
}

export interface BlueprintScenario {
  id: string;
  linkedSystemId: SystemId;
  title: LocalizedText;
  promptExample: LocalizedText;
  keywords: string[];
  boundedContexts: LocalizedText;
  databaseStrategy: LocalizedText;
  aiRagIntegration: LocalizedText;
  productionGuarantees: LocalizedText;
  provenProjects: {
    systemId: SystemId;
    scrollTargetKey: string;
    name: LocalizedText;
    proof: LocalizedText;
  }[];
  recommendedStack: string[];
}

export interface BlueprintMatchResult {
  scenario: BlueprintScenario;
  matchedKeywords: string[];
  isFallback: boolean;
}

export interface AuditEventSpec {
  level: 'info' | 'ok' | 'warn' | 'guard';
  code: string;
  message: LocalizedText;
  latency: string;
}

export interface StageSimulationSpec {
  triggerLabel: LocalizedText;
  burstMessage: LocalizedText;
  phases: LocalizedText[];
  auditEvents: AuditEventSpec[];
}

export interface StageNodeCallout {
  position: [number, number, number];
  color: string;
  label: LocalizedText;
}

export interface StageMetadataEntry {
  code: string;
  name: LocalizedText;
  sub: LocalizedText;
  legend: { color: string; label: LocalizedText }[];
  nodeCallouts: StageNodeCallout[];
}

export const PROFILE = {
  name: 'Taha Shabaan',
  email: 'tahashabaan48@gmail.com',
  phone: '+20 114 784 6428',
  phoneHref: 'tel:+201147846428',
  github: 'https://github.com/taha-shabaan',
  linkedin: 'https://linkedin.com/in/taha-shabaan',
};

export const WHATSAPP_URLS: Record<Locale, string> = {
  en: 'https://wa.me/201147846428?text=Hi%20Taha%2C%20I%20saw%20your%20portfolio%20at%20taha-shabaan.online%20and%20would%20like%20to%20connect.',
  ar: 'https://wa.me/201147846428?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D8%B7%D9%87%D8%8C%20%D8%B4%D8%A7%D9%87%D8%AF%D8%AA%20%D9%85%D9%88%D9%82%D8%B9%D9%83%20taha-shabaan.online%20%D9%88%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D9%85%D8%B9%D9%83.',
};

export const HERO_STACK_ITEMS = [
  'Go',
  'Node.js',
  'TypeScript',
  'React',
  'PostgreSQL',
  'Python',
  'LangChain',
  'LangGraph',
  'RAG',
] as const;

export const VIDEO_TRANSCRIPT_CHAPTERS: {
  time: string;
  heading: LocalizedText;
  text: LocalizedText;
}[] = [
  {
    time: '0:00 – 0:40',
    heading: { en: 'Requirements to Technical Specs', ar: 'من فهم العمل إلى المتطلبات التقنية' },
    text: {
      en: 'CS graduate focused on end-to-end engineering: translating business goals and domain logic into explicit technical specifications before writing code.',
      ar: 'خريج علوم الحاسب، أبدأ دائماً بفهم احتياجات العمل وتحليل المشكلة وتحويلها إلى متطلبات تقنية واضحة قبل كتابة الكود.',
    },
  },
  {
    time: '0:40 – 1:18',
    heading: { en: 'Backend, ERP & Commerce Systems', ar: 'الباك-إند وأنظمة ERP والتجارة' },
    text: {
      en: 'Designing maintainable architectures, APIs, and databases with focus on security, performance, and scale across ERP, warehouse, and e-commerce platforms.',
      ar: 'تصميم معماريات وقواعد بيانات وAPIs تركز على الأمان والأداء وقابلية التوسع عبر أنظمة ERP والمخازن ومنصات التجارة الإلكترونية.',
    },
  },
  {
    time: '1:18 – 2:04',
    heading: { en: 'Full-Stack, LangGraph Agents & Ops', ar: 'Full-Stack ووكلاء LangGraph والمراقبة' },
    text: {
      en: 'Bridging frontend UI/UX with backend services, building LangChain/LangGraph AI agents wired to APIs and databases, monitoring production logs, and optimizing token usage.',
      ar: 'الربط السلس بين الواجهات والباك-إند، وبناء وكلاء AI باستخدام LangChain وLangGraph، مع مراقبة الأنظمة بعد النشر وتحسين استهلاك التوكينز.',
    },
  },
  {
    time: '2:04 – 2:47',
    heading: { en: 'Core Stack & Availability', ar: 'التقنيات الأساسية والتواصل' },
    text: {
      en: 'Core stack: Go, Node.js, TypeScript, Python, PostgreSQL, Redis, and Docker. Open to Software Engineering and AI Engineering roles via WhatsApp or LinkedIn.',
      ar: 'التقنيات الأساسية: Go وNode.js وTypeScript وPython وPostgreSQL وRedis وDocker. متاح لفرص Software وAI Engineering عبر واتساب ولينكدإن.',
    },
  },
];

export const STUDIO_COPY = {
  skipToContent: {
    en: 'Skip to main content',
    ar: 'الانتقال إلى المحتوى الرئيسي',
  },
  statusPill: {
    en: 'ERP Engineer @ Namy · Open to Remote',
    ar: 'مهندس ERP في Namy · متاح للعمل عن بُعد',
  },
  name: {
    en: 'Taha Shabaan',
    ar: 'طه شعبان',
  },
  heroHeadlineMain: {
    en: 'Backend & AI Systems Engineer',
    ar: 'مهندس أنظمة خلفية وذكاء اصطناعي',
  },
  heroHeadlineSub: {
    en: 'Turning business requirements into reliable production systems and applied AI workflows.',
    ar: 'تحويل متطلبات الأعمال إلى أنظمة إنتاجية موثوقة ومسارات ذكاء اصطناعي عملية.',
  },
  aboutMeLabel: {
    en: 'About',
    ar: 'نبذة عني',
  },
  aboutMeVerbatim: {
    en: 'Software engineer who builds the parts of a product where mistakes cost money: payments, inventory, accounting, and bookings. Shipped ERP modules in Go, added payments and shipping to a live marketplace, and cut critical PostgreSQL query latency by up to 65%. Also builds AI agents and RAG workflows in Python.',
    ar: 'مهندس برمجيات يبني الأجزاء الحساسة في المنتجات حيث تكلف الأخطاء مالاً: المدفوعات والمخزون والمحاسبة والحجوزات. طوّرت وحدات ERP بلغة Go، وأضفت المدفوعات والشحن إلى سوق إلكتروني حي، وخفّضت زمن استجابة استعلامات PostgreSQL الحرجة بنسبة تصل إلى 65%، كما أبني وكلاء الذكاء الاصطناعي ومسارات RAG بلغة Python.',
  },
  watchVideoCta: {
    en: 'Watch 2:47 Video CV',
    ar: 'مشاهدة الفيديو التعريفي (2:47)',
  },
  downloadPdfCta: {
    en: 'Download CV (PDF)',
    ar: 'تحميل السيرة الذاتية (PDF)',
  },
  cvMeta: {
    en: 'PDF · 1 page · Updated 2026',
    ar: 'PDF · صفحة واحدة · محدّث 2026',
  },
  availabilityNote: {
    en: 'Cairo (UTC+2) · Replies within 24h',
    ar: 'القاهرة (UTC+2) · الرد خلال 24 ساعة',
  },
  portraitCaption: {
    en: 'Video Introduction · Egypt · Remote',
    ar: 'مقدمة بالفيديو · مصر · عمل عن بُعد',
  },
  navChapters: {
    intro: { en: 'About', ar: 'نبذة' },
    experience: { en: 'Experience', ar: 'الخبرات' },
    projects: { en: 'Systems', ar: 'الأنظمة' },
    blueprint: { en: 'Blueprint', ar: 'المعمارية' },
    skills: { en: 'Stack', ar: 'المهارات' },
  },
  kpis: [
    {
      value: '180+',
      label: { en: 'Go REST endpoints across 8 DDD modules', ar: 'نقطة API بلغة Go عبر 8 وحدات DDD' },
    },
    {
      value: '-65%',
      label: { en: 'Critical PostgreSQL query latency', ar: 'تقليل زمن استعلامات PostgreSQL الحرجة' },
    },
    {
      value: '0',
      label: { en: 'Double-bookings under GIST locking', ar: 'حجوزات متداخلة مع قيود GIST' },
    },
    {
      value: '-80%',
      label: { en: 'SKU onboarding across 1,000+ items', ar: 'توفير وقت إدخال أكثر من 1,000 منتج' },
    },
  ],
  sectionHeaders: {
    experienceTitle: { en: 'Engineering Experience', ar: 'الخبرات الهندسية' },
    experienceSub: {
      en: 'Roles spanning multi-tenant Go ERPs, low-latency financial APIs, live commerce integrations, and agentic healthcare systems.',
      ar: 'أدوار هندسية تشمل أنظمة ERP بلغة Go، واجهات مالية منخفضة الكمون، منصات تجارة حية، وأنظمة صحية مدعومة بالذكاء الاصطناعي.',
    },
    projectsTitle: { en: 'Selected Production Systems', ar: 'أبرز الأنظمة الإنتاجية' },
    projectsSub: {
      en: 'Three live commerce and ERP platforms — inspect their architecture in 3D, switch to real production code, or open the live domains.',
      ar: 'ثلاث منصات تجارة وERP تعمل في الإنتاج — استعرض معماريتها في المشهد ثلاثي الأبعاد، تصفّح الكود الإنتاجي، أو افتح الروابط الحية.',
    },
    blueprintTitle: { en: 'Requirements to Production Blueprint', ar: 'تحويل المتطلبات إلى معمارية إنتاجية' },
    blueprintSub: {
      en: 'Choose a production pattern or enter keywords from your requirements to map services, concurrency locks, and AI/RAG integration.',
      ar: 'اختر نمطاً إنتاجياً أو أدخل كلمات مفتاحية من متطلبات مشروعك لاستعراض تقسيم الخدمات وتزامن قواعد البيانات وتكامل الذكاء الاصطناعي وRAG.',
    },
    skillsTitle: { en: 'Technical Stack & Credentials', ar: 'المهارات التقنية والشهادات' },
  },
  educationItems: [
    {
      title: {
        en: 'B.Sc. in Computer Science — Beni-Suef University, Egypt',
        ar: 'بكالوريوس علوم الحاسب — جامعة بني سويف، مصر',
      },
      date: { en: '2025', ar: '2025' },
    },
    {
      title: {
        en: 'Generative AI Engineer Bootcamp: Build AI Agents in Python — Udemy',
        ar: 'معسكر هندسة الذكاء الاصطناعي التوليدي: بناء وكلاء الذكاء الاصطناعي بلغة Python — Udemy',
      },
      date: { en: 'Dec 2026', ar: 'ديسمبر 2026' },
    },
  ],
  contactBannerTitle: {
    en: 'Need an engineer for payments, inventory, PostgreSQL, or applied AI?',
    ar: 'تحتاج مهندساً لبناء المدفوعات والمخزون وPostgreSQL أو حلول الذكاء الاصطناعي؟',
  },
  contactBtn: {
    en: 'Email Taha',
    ar: 'مراسلة طه',
  },
  stageUi: {
    ariaLabel: { en: 'Interactive 3D Engineering Simulator', ar: 'محاكي المعمارية الهندسية ثلاثي الأبعاد' },
    initializing: { en: 'Initializing 3D Architecture View…', ar: 'جاري تهيئة العرض ثلاثي الأبعاد…' },
    tapToLoadTitle: { en: 'Interactive 3D Architecture Simulator', ar: 'محاكي المعمارية ثلاثي الأبعاد' },
    tapToLoadSub: {
      en: 'Inspect live simulations of Namy ERP, GenZ S3 cutover, Leopard SKU pipeline, Refund API idempotency, and MedNet GIST + RAG.',
      ar: 'استعرض محاكاة تفاعلية لنظام Namy، وترحيل GenZ، واستيراد Leopard، وحماية Refund API، وحجز MedNet مع RAG.',
    },
    tapToLoadBtn: { en: 'Load 3D Simulator', ar: 'تشغيل المحاكي ثلاثي الأبعاد' },
    liveLabel: { en: '3D Simulation', ar: 'محاكاة ثلاثية الأبعاد' },
    blueprintLabel: { en: 'Blueprint Sync', ar: 'مزامنة المعمارية' },
    orbit: { en: 'Orbit', ar: 'تدوير' },
    lock: { en: 'Lock', ar: 'قفل' },
    play: { en: 'Play', ar: 'تشغيل' },
    pause: { en: 'Pause', ar: 'إيقاف' },
    reset: { en: 'Reset', ar: 'إعادة' },
    dragHint: { en: 'Drag to orbit 360°', ar: 'اسحب للتدوير 360°' },
    fallbackSub: { en: '2D Architecture Schematic Fallback', ar: 'مخطط معماري ثنائي الأبعاد (بديل WebGL)' },
    retry3d: { en: 'Retry 3D View', ar: 'إعادة تشغيل العرض ثلاثي الأبعاد' },
    inspectIn3d: { en: 'Inspect in 3D', ar: 'استعراض في 3D' },
    activeIn3d: { en: 'Active in 3D', ar: 'معروض في 3D' },
  },
  copyUi: {
    copy: { en: 'Copy', ar: 'نسخ' },
    copied: { en: 'Copied', ar: 'تم النسخ' },
    failed: { en: 'Copy failed — select manually', ar: 'تعذّر النسخ — حدّد النص يدوياً' },
  },
  blueprintUi: {
    inputLabel: {
      en: 'Describe your backend or AI requirement',
      ar: 'اكتب متطلب النظام الخلفي أو الذكاء الاصطناعي',
    },
    placeholder: {
      en: 'e.g. Go ERP, Medical RAG, Iyzico webhooks, Bosta',
      ar: 'مثال: Go ERP، حجز طبي RAG، Iyzico، شحن Bosta',
    },
    submit: { en: 'Map Blueprint', ar: 'توليد المعمارية' },
    emptyNotice: {
      en: 'Enter a keyword (like Go, RAG, PostgreSQL, Paymob, or Bosta) or choose one of the 4 presets above.',
      ar: 'أدخل كلمة مفتاحية (مثل Go أو RAG أو PostgreSQL أو Paymob أو Bosta) أو اختر أحد النماذج الأربعة أعلاه.',
    },
    fallbackNotice: {
      en: 'No exact keyword match — showing closest ERP archetype. Try keywords: Go, RAG, PostgreSQL, Iyzico, Paymob, or Bosta.',
      ar: 'لا يوجد تطابق حرفي للكلمات — يتم عرض أقرب نمط معماري (ERP). جرّب: Go أو RAG أو PostgreSQL أو Iyzico أو Paymob أو Bosta.',
    },
    matchedPrefix: {
      en: 'Matched keywords:',
      ar: 'الكلمات المطابقة:',
    },
  },
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-namy',
    company: { en: 'Namy', ar: 'نامي — Namy' },
    role: { en: 'Software Engineer', ar: 'مهندس برمجيات' },
    employmentType: { en: 'Full-time · Remote', ar: 'دوام كامل · عن بُعد' },
    period: { en: 'Mar 2026 – Present', ar: 'مارس 2026 – حتى الآن' },
    linkedSystemId: 'namy',
    summary: {
      en: 'Core backend engineer on a multi-tenant Go ERP & commerce platform serving SMBs across Egypt and MENA.',
      ar: 'مهندس أنظمة خلفية أساسي لمنصة ERP وتجارة إلكترونية متعددة المستأجرين في مصر والشرق الأوسط.',
    },
    deliverables: {
      en: [
        'Owned 8 Go DDD bounded contexts (180+ REST endpoints) with PostgreSQL migrations (Goose) and compile-time type-safe sqlc/pgx queries.',
        'Reconciled warehouse operations with finance: purchase receipts drive valuation, and sales invoices post directly to accounting with line-level VAT.',
      ],
      ar: [
        'تطوير 8 وحدات Go DDD بأكثر من 180 نقطة REST مع هجرات Goose واستعلامات sqlc/pgx الآمنة الأنواع.',
        'ربط حركة المخازن بالمالية: إيصالات الشراء تحدّث التقييم وفواتير المبيعات تُرحَّل مباشرة للمحاسبة مع حساب VAT لكل بند.',
      ],
    },
    stack: ['Go', 'DDD', 'PostgreSQL', 'sqlc', 'pgx', 'Goose'],
  },
  {
    id: 'exp-refund',
    company: { en: 'Refund API Platform', ar: 'منصة Refund API المالية' },
    role: { en: 'Backend Developer', ar: 'مطور خلفية (Backend Developer)' },
    employmentType: { en: 'Full-time · Remote', ar: 'دوام كامل · عن بُعد' },
    period: { en: 'Apr 2025 – Jan 2026', ar: 'أبريل 2025 – يناير 2026' },
    linkedSystemId: 'refund',
    summary: {
      en: 'High-reliability financial APIs, ledger reporting, and payment webhook orchestration.',
      ar: 'واجهات خلفية مالية عالية الاعتمادية وتقارير محاسبية ومعالجة مدفوعات.',
    },
    deliverables: {
      en: [
        'Cut critical Node.js & PostgreSQL query latency by up to 65% using EXPLAIN ANALYZE profiling, composite/partial indexes, and query rewrites.',
        'Automated nested debit/credit financial rollups via PostgreSQL recursive CTEs and SQL window functions.',
        'Integrated Iyzico with idempotent webhook handlers and exponential-backoff retries to stop duplicate charges and dropped payment events.',
      ],
      ar: [
        'تقليل زمن استجابة استعلامات Node.js وPostgreSQL الحرجة بنسبة تصل إلى 65% عبر EXPLAIN ANALYZE والفهارس المركبة والجزئية.',
        'أتمتة تقارير تجميع المدين والدائن عبر الحسابات الهرمية باستخدام Recursive CTEs ودوال النوافذ.',
        'دمج Iyzico بمعالجات Webhook محصّنة (Idempotent) وإعادة محاولة بـ Exponential Backoff لمنع الخصم المكرر.',
      ],
    },
    stack: ['Node.js', 'PostgreSQL', 'EXPLAIN ANALYZE', 'Recursive CTEs', 'Iyzico'],
  },
  {
    id: 'exp-freelance',
    company: { en: 'Freelance Systems Engineering (GenZ & Leopard)', ar: 'هندسة أنظمة مستقلة (GenZ وLeopard)' },
    role: { en: 'Backend, Full-Stack & Payments Engineer', ar: 'مهندس باك-إند وFull-Stack ومدفوعات' },
    employmentType: { en: 'Freelance · Remote', ar: 'عمل حر · عن بُعد' },
    period: { en: 'May 2023 – Present', ar: 'مايو 2023 – حتى الآن' },
    linkedSystemId: 'genzapp',
    summary: {
      en: 'Delivered production checkout rails, shipping webhooks, cloud storage cutovers, and bulk catalog pipelines for live commerce clients.',
      ar: 'تسليم بوابات دفع موحدة وتكاملات شحن وترحيل تخزين سحابي ومسارات استيراد منتجات لمنصات تجارة حية.',
    },
    deliverables: {
      en: [
        'Delivered unified Paymob/Kashier payments, Bosta logistics tracking, and a verified zero-broken-link Azure Blob → AWS S3 cutover for GenZ.',
        'Automated nested SKU ingestion (-80% onboarding time across 1,000+ SKUs), Paymob checkout, and asset depreciation for Leopard.',
      ],
      ar: [
        'توحيد مدفوعات Paymob وKashier وربط شحن Bosta وترحيل Azure Blob → AWS S3 بلا روابط مكسورة لمنصة GenZ.',
        'أتمتة استيراد المنتجات المتفرعة (توفير 80% عبر +1,000 منتج) وربط Paymob وإهلاك الأصول لمنصة Leopard.',
      ],
    },
    stack: ['React', 'Next.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'AWS S3'],
  },
  {
    id: 'exp-mednet',
    company: { en: 'Medical Network (MedNet)', ar: 'الشبكة الطبية — MedNet' },
    role: { en: 'Software Engineer (Volunteer)', ar: 'مهندس برمجيات (تطوعي)' },
    employmentType: { en: 'Volunteer · Remote', ar: 'تطوعي · عن بُعد' },
    period: { en: 'Feb 2026 – May 2026', ar: 'فبراير 2026 – مايو 2026' },
    linkedSystemId: 'mednet',
    summary: {
      en: 'Healthcare booking and clinical workflow platform in Go (Fiber, GORM), PostgreSQL, and Python AI.',
      ar: 'منصة حجوزات وخدمات طبية تربط المرضى بالعيادات والمعامل باستخدام Go وPostgreSQL وPython.',
    },
    deliverables: {
      en: [
        'Eliminated concurrent double bookings using PostgreSQL exclusion constraints (EXCLUDE USING GIST) inside Go transactions.',
        'Built PostGIS nearby-provider search, prescriptions, diagnostic orders, Casbin RBAC, and email OTP authentication.',
        'Built an agentic medical RAG assistant in Python with LangChain, LangGraph, tool calling, Pinecone retrieval, and Gemini/Qwen.',
      ],
      ar: [
        'منع تضارب الحجوزات المتزامنة عبر قيود PostgreSQL (EXCLUDE USING GIST) داخل معاملات Go.',
        'بناء البحث الجغرافي عبر PostGIS والروشتات والتحاليل وصلاحيات Casbin والتحقق بـ Email OTP.',
        'تطوير مساعد طبي بـ Agentic RAG في Python باستخدام LangChain وLangGraph وTool Calling وPinecone وGemini/Qwen.',
      ],
    },
    stack: ['Go', 'PostgreSQL', 'PostGIS', 'Python', 'LangChain', 'LangGraph', 'RAG'],
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'namy',
    code: 'SYS-01',
    name: 'Namy',
    tagline: {
      en: 'Multi-Tenant ERP & Commerce Monolith in Go',
      ar: 'منصة ERP وتجارة إلكترونية متعددة المستأجرين بلغة Go',
    },
    category: { en: 'Go Modular Monolith · DDD · ERP', ar: 'Go DDD · نظام ERP وتجارة' },
    period: { en: 'Mar 2026 – Present', ar: 'مارس 2026 – حتى الآن' },
    imagePath: '/projects/namy.svg',
    externalUrl: 'https://namy.store',
    linkLabel: { en: 'namy.store', ar: 'namy.store' },
    headlineMetric: { en: '8 DDD Modules · 180+ Endpoints', ar: '8 وحدات DDD · +180 نقطة API' },
    description: {
      en: 'Go modular monolith separating catalog, inventory, purchasing, sales, accounting, CRM, taxation, and payments behind strict sqlc/pgx contracts so stock reservations and line-level VAT stay ledger-accurate.',
      ar: 'معمارية Go Modular Monolith تفصل الكتالوج والمخزون والمشتريات والمبيعات والمحاسبة وCRM والضرائب والمدفوعات بعقود sqlc/pgx صارمة لضمان دقة حجز المخزون وضريبة القيمة المضافة.',
    },
    highlights: {
      en: [
        'Warehouse reservations, inter-branch transfers, and variant price history backed by Goose migrations.',
        'Atomic Go transactions link every sales invoice directly to stock deduction, VAT calculation, and accounting journals.',
      ],
      ar: [
        'مسارات حجز المخزون والتحويل بين المخازن وسجل أسعار المتغيرات مدعومة بهجرات Goose.',
        'معاملات Go ذرية تربط كل فاتورة بيع بخصم المخزون وحساب الضريبة وترحيل القيد المحاسبي.',
      ],
    },
    stack: ['Go', 'DDD', 'PostgreSQL', 'sqlc', 'pgx', 'Goose'],
    codeSnippet: {
      label: {
        en: 'Go + pgx/sqlc — Atomic Stock Reservation & VAT Invoice Posting',
        ar: 'Go + pgx/sqlc — حجز المخزون وترحيل الفاتورة وضريبة VAT ذرياً',
      },
      language: 'go',
      code: `tx, err := pool.BeginTx(ctx, pgx.TxOptions{IsoLevel: pgx.ReadCommitted})
if err != nil { return err }
defer tx.Rollback(ctx)

q := db.New(tx)
if err := q.ReserveWarehouseStock(ctx, db.ReserveStockParams{
    TenantID: cmd.TenantID, VariantID: cmd.VariantID, Qty: cmd.Qty,
}); err != nil { return err }

vatCents := (cmd.SubtotalCents * cmd.VatBps) / 10_000
if err := q.PostSalesJournal(ctx, db.PostJournalParams{
    TenantID: cmd.TenantID, InvoiceID: cmd.InvoiceID, VatCents: vatCents,
}); err != nil { return err }
return tx.Commit(ctx)`,
    },
  },
  {
    id: 'genzapp',
    code: 'SYS-02',
    name: 'GenZ',
    tagline: {
      en: 'Unified Checkout, Bosta Logistics & Verified S3 Cutover',
      ar: 'مدفوعات موحدة وشحن Bosta وترحيل S3 موثّق',
    },
    category: { en: 'NestJS · Next.js · PostgreSQL · Payments', ar: 'NestJS · Next.js · مدفوعات وشحن وسحابة' },
    period: { en: 'May 2023 – Present', ar: 'مايو 2023 – حتى الآن' },
    imagePath: '/projects/genzapp.svg',
    externalUrl: 'https://genzapp.com',
    linkLabel: { en: 'genzapp.com', ar: 'genzapp.com' },
    headlineMetric: { en: 'Unified Checkout + 0 Broken S3 Links', ar: 'دفع موحّد + صفر روابط S3 مكسورة' },
    description: {
      en: 'Live wellness marketplace with one shared Paymob/Kashier checkout adapter, end-to-end Bosta shipping webhooks, a dry-run verified Azure Blob → AWS S3 migration, WhatsApp notifications, and Cloudflare Turnstile.',
      ar: 'سوق إلكتروني حي بواجهة دفع مشتركة لـ Paymob وKashier، وتكامل شحن Bosta الكامل عبر Webhooks، وترحيل موثّق من Azure Blob إلى AWS S3 بلا روابط مكسورة مع إشعارات WhatsApp وحماية Turnstile.',
    },
    highlights: {
      en: [
        'One shared payment adapter keeps Paymob and Kashier webhook state synchronized with PostgreSQL order records.',
        'Scripted dry run → bulk S3 upload → ETag validation → atomic database URL rewrite eliminated broken links.',
      ],
      ar: [
        'واجهة دفع موحدة تحافظ على تزامن أحداث Paymob وKashier مع حالة الطلبات في PostgreSQL.',
        'ترحيل مؤتمت عبر محاكاة مسبقة وتحقق ETag وتحديث ذري لروابط قاعدة البيانات بدون أي رابط مكسور.',
      ],
    },
    stack: ['React', 'Next.js', 'NestJS', 'PostgreSQL', 'Paymob', 'Kashier', 'Bosta', 'AWS S3'],
    codeSnippet: {
      label: {
        en: 'TypeScript — Idempotent Multi-Gateway Webhook Sync (Paymob / Kashier)',
        ar: 'TypeScript — مزامنة Webhooks موحدة ومحصّنة (Paymob / Kashier)',
      },
      language: 'ts',
      code: `async function handlePaymentWebhook(provider: 'paymob' | 'kashier', raw: unknown) {
  const event = gateways[provider].verifyAndNormalize(raw);
  return db.transaction(async (tx) => {
    const inserted = await tx.insertWebhookEventIfNew(event.idempotencyKey);
    if (!inserted) return { status: 'duplicate_ignored' };

    await tx.updateOrderPaymentState(event.orderId, event.status, event.amountCents);
    if (event.status === 'paid') await bostaClient.dispatchShipment(event.orderId);
    return { status: 'processed' };
  });
}`,
    },
  },
  {
    id: 'leopard',
    code: 'SYS-03',
    name: 'Leopard',
    tagline: {
      en: 'ERP, CRM & Nested SKU Bulk Ingestion Pipeline',
      ar: 'منصة ERP وCRM وخط استيراد المنتجات المتفرعة بالجملة',
    },
    category: { en: 'Node.js · MongoDB · Paymob · ERP/CRM', ar: 'Node.js · MongoDB · Paymob · ERP/CRM' },
    period: { en: 'May 2023 – Present', ar: 'مايو 2023 – حتى الآن' },
    imagePath: '/projects/leopard.svg',
    externalUrl: 'https://leopardegy.net',
    linkLabel: { en: 'leopardegy.net', ar: 'leopardegy.net' },
    headlineMetric: { en: '-80% Onboarding (1,000+ SKUs)', ar: 'توفير 80% في إدخال +1,000 منتج' },
    description: {
      en: 'Commerce ERP/CRM cutting manual catalog onboarding by 80% across 1,000+ nested SKU variants, paired with multi-method Paymob checkout, vendor workflows, financial analytics, and asset depreciation.',
      ar: 'منصة ERP وCRM للتجارة خفّضت وقت إدخال المنتجات بنسبة 80% عبر +1,000 منتج متفرع، مع دفع Paymob متعدد الوسائل وإدارة الموردين والتحليلات المالية وإهلاك الأصول.',
    },
    highlights: {
      en: [
        'Streaming CSV/Excel parser validates parent products + nested variants and upserts in bounded MongoDB bulkWrite chunks.',
        'Integrated 3+ Paymob payment rails alongside vendor settlement, financial reporting, and depreciation schedules.',
      ],
      ar: [
        'معالج تدفقي لملفات CSV/Excel يتحقق من المنتجات ومتغيراتها المتداخلة ويخزنها بدفعات MongoDB bulkWrite.',
        'ربط أكثر من 3 طرق دفع عبر Paymob مع تسويات الموردين والتقارير المالية وجداول إهلاك الأصول.',
      ],
    },
    stack: ['Node.js', 'MongoDB', 'CSV/Excel Pipelines', 'Paymob', 'ERP/CRM'],
    codeSnippet: {
      label: {
        en: 'Node.js + MongoDB — Chunked Nested SKU Bulk Upsert (-80% Onboarding)',
        ar: 'Node.js + MongoDB — استيراد المنتجات المتفرعة بدفعات bulkWrite',
      },
      language: 'ts',
      code: `for (const chunk of chunkArray(parsedParents, 250)) {
  const ops = chunk.map((sku) => ({
    updateOne: {
      filter: { skuCode: sku.code },
      update: { $set: { title: sku.title, variants: sku.variants, updatedAt: new Date() } },
      upsert: true,
    },
  }));
  await productsCollection.bulkWrite(ops, { ordered: false });
}`,
    },
  },
];

export const STAGE_METADATA: Record<SystemId, StageMetadataEntry> = {
  namy: {
    code: 'SYS-01',
    name: { en: 'Namy', ar: 'نامي — Namy' },
    sub: {
      en: 'Go DDD · 8 Core Modules · 180+ Endpoints',
      ar: 'Go DDD · 8 وحدات أساسية · +180 نقطة API',
    },
    legend: [
      { color: '#38bdf8', label: { en: 'Go DDD Core', ar: 'نواة Go DDD' } },
      { color: '#34d399', label: { en: 'Stock & Valuation', ar: 'المخزون والتقييم' } },
      { color: '#f59e0b', label: { en: 'VAT & Ledger', ar: 'الضريبة والمحاسبة' } },
    ],
    nodeCallouts: [
      { position: [0, 1.55, 0], color: '#38bdf8', label: { en: 'Go DDD · sqlc', ar: 'Go DDD · sqlc' } },
      { position: [-1.75, 0.35, 0.65], color: '#34d399', label: { en: 'Stock Reserve', ar: 'حجز المخزون' } },
      { position: [1.75, 0.25, -0.55], color: '#f59e0b', label: { en: 'VAT Journal', ar: 'قيد VAT' } },
    ],
  },
  genzapp: {
    code: 'SYS-02',
    name: { en: 'GenZ', ar: 'منصة GenZ' },
    sub: {
      en: 'Paymob + Kashier · Bosta · Azure → AWS S3',
      ar: 'Paymob وKashier · شحن Bosta · ترحيل S3',
    },
    legend: [
      { color: '#38bdf8', label: { en: 'Unified Payment Rail', ar: 'واجهة الدفع الموحدة' } },
      { color: '#a78bfa', label: { en: 'Bosta Webhooks', ar: 'شحن Bosta' } },
      { color: '#34d399', label: { en: 'Verified S3 Cutover', ar: 'ترحيل S3 الموثّق' } },
    ],
    nodeCallouts: [
      { position: [-1.65, 0.65, 0.5], color: '#38bdf8', label: { en: 'Paymob + Kashier', ar: 'Paymob وKashier' } },
      { position: [0, 1.5, 0], color: '#a78bfa', label: { en: 'Bosta Webhooks', ar: 'شحن Bosta' } },
      { position: [1.7, 0.45, -0.4], color: '#34d399', label: { en: 'AWS S3 · ETag', ar: 'AWS S3 · ETag' } },
    ],
  },
  leopard: {
    code: 'SYS-03',
    name: { en: 'Leopard', ar: 'منصة Leopard' },
    sub: {
      en: '1,000+ SKUs (-80%) · Paymob · ERP/CRM',
      ar: '+1,000 منتج (-80%) · Paymob · ERP/CRM',
    },
    legend: [
      { color: '#38bdf8', label: { en: 'CSV/Excel Batch', ar: 'استيراد CSV/Excel' } },
      { color: '#34d399', label: { en: 'MongoDB Upsert', ar: 'تخزين MongoDB' } },
      { color: '#f59e0b', label: { en: 'Paymob & Ledger', ar: 'Paymob والإهلاك' } },
    ],
    nodeCallouts: [
      { position: [-1.6, 0.85, 0.45], color: '#38bdf8', label: { en: 'CSV/Excel Stream', ar: 'تدفق CSV/Excel' } },
      { position: [0, 1.5, 0], color: '#34d399', label: { en: 'MongoDB bulkWrite', ar: 'MongoDB bulkWrite' } },
      { position: [1.7, 0.25, -0.45], color: '#f59e0b', label: { en: 'Paymob + Ledger', ar: 'Paymob والإهلاك' } },
    ],
  },
  refund: {
    code: 'EXP-02',
    name: { en: 'Refund API Platform', ar: 'منصة Refund API' },
    sub: {
      en: '-65% PG Latency · Recursive CTEs · Iyzico',
      ar: '-65% زمن PG · Recursive CTEs · Iyzico',
    },
    legend: [
      { color: '#38bdf8', label: { en: 'Partial Index (-65%)', ar: 'فهرس جزئي (-65%)' } },
      { color: '#a78bfa', label: { en: 'Recursive CTE Rollup', ar: 'تجميع Recursive CTE' } },
      { color: '#34d399', label: { en: 'Idempotency Shield', ar: 'حماية Idempotency' } },
    ],
    nodeCallouts: [
      { position: [-1.65, 0.65, 0.4], color: '#38bdf8', label: { en: 'Partial Index -65%', ar: 'فهرس جزئي -65%' } },
      { position: [0, 1.5, 0], color: '#a78bfa', label: { en: 'Recursive CTE', ar: 'Recursive CTE' } },
      { position: [1.7, 0.35, -0.5], color: '#34d399', label: { en: 'Iyzico Idempotency', ar: 'حماية Iyzico' } },
    ],
  },
  mednet: {
    code: 'EXP-04',
    name: { en: 'Medical Network (MedNet)', ar: 'الشبكة الطبية (MedNet)' },
    sub: {
      en: 'GIST · PostGIS · Casbin · LangChain / LangGraph RAG',
      ar: 'GIST · PostGIS · Casbin · LangChain وLangGraph RAG',
    },
    legend: [
      { color: '#f43f5e', label: { en: 'GIST 23P01 Lock', ar: 'قفل GIST 23P01' } },
      { color: '#34d399', label: { en: 'PostGIS Radar', ar: 'بحث PostGIS' } },
      { color: '#38bdf8', label: { en: 'LangGraph RAG', ar: 'وكيل LangGraph RAG' } },
    ],
    nodeCallouts: [
      { position: [-1.65, 0.65, 0.45], color: '#f43f5e', label: { en: 'GIST 23P01 Lock', ar: 'قفل GIST 23P01' } },
      { position: [0, 1.5, 0], color: '#34d399', label: { en: 'PostGIS ST_Distance', ar: 'بحث PostGIS' } },
      { position: [1.7, 0.4, -0.45], color: '#38bdf8', label: { en: 'LangGraph · Pinecone', ar: 'LangGraph · Pinecone' } },
    ],
  },
};

export const STAGE_SIMULATIONS: Record<SystemId, StageSimulationSpec> = {
  namy: {
    triggerLabel: { en: 'Run Stock → VAT Invoice', ar: 'تشغيل حركة مخزون ← فاتورة VAT' },
    burstMessage: {
      en: 'TX COMMITTED · Stock reserved, VAT calculated & accounting journal posted',
      ar: 'تم الترحيل · حجز المخزون وحساب الضريبة وتسجيل القيد المحاسبي',
    },
    phases: [
      {
        en: 'Purchase Receipt → Warehouse rack stock valuation updated (Goose / sqlc)',
        ar: 'إيصال شراء ← تحديث تقييم المخزون ورفوف المستودع (Goose / sqlc)',
      },
      {
        en: 'Sales Order → Inventory reservation locked across warehouse transfer',
        ar: 'أمر بيع ← قفل حجز المخزون والتحويل بين المخازن',
      },
      {
        en: 'Invoice Issued → Line-level VAT computed & Accounting journal posted',
        ar: 'إصدار الفاتورة ← حساب ضريبة القيمة المضافة وترحيل القيد المحاسبي',
      },
    ],
    auditEvents: [
      {
        level: 'info',
        code: 'PGX.TX',
        message: { en: 'BEGIN READ COMMITTED · ReserveWarehouseStock(sku_409, qty=12)', ar: 'بدء معاملة PGX · حجز المخزون (sku_409، الكمية 12)' },
        latency: '3.1ms',
      },
      {
        level: 'warn',
        code: 'VAT.LINE',
        message: { en: 'Computed 14% VAT in integer cents · balanced debit/credit rows', ar: 'حساب ضريبة 14% بوحدة القرش وتوازن قيود المدين والدائن' },
        latency: '1.4ms',
      },
      {
        level: 'ok',
        code: 'COMMIT',
        message: { en: 'Journal #INV-8421 committed · 0 inventory valuation drift', ar: 'اعتماد القيد #INV-8421 · صفر فرق في تقييم المخزون' },
        latency: '4.8ms',
      },
    ],
  },
  genzapp: {
    triggerLabel: { en: 'Run Checkout + S3 Cutover', ar: 'محاكاة الدفع والشحن وترحيل S3' },
    burstMessage: {
      en: 'VERIFIED · Paymob/Kashier synced, Bosta shipment dispatched, 0 broken S3 links',
      ar: 'تم التحقق · تزامن الدفع وشحن Bosta مع صفر روابط S3 مكسورة',
    },
    phases: [
      {
        en: 'Paymob + Kashier merged behind one shared payment interface',
        ar: 'دمج Paymob وKashier خلف واجهة دفع موحدة ومتزامنة',
      },
      {
        en: 'Bosta Shipping → Pickup, quote & live webhook parcel tracking active',
        ar: 'شحن Bosta ← استلام وعرض سعر وتتبع الشحنة عبر Webhooks',
      },
      {
        en: 'Azure Blob → AWS S3 ETag verified & PostgreSQL URLs rewritten (0 broken)',
        ar: 'ترحيل Azure → AWS S3 مع تحقق ETag وتحديث روابط PostgreSQL بلا أخطاء',
      },
    ],
    auditEvents: [
      {
        level: 'info',
        code: 'PAY.SYNC',
        message: { en: 'Paymob/Kashier webhook verified · order #GZ-2914 marked paid', ar: 'تحقق Webhook لـ Paymob/Kashier · تحديث الطلب #GZ-2914' },
        latency: '18ms',
      },
      {
        level: 'info',
        code: 'BOSTA',
        message: { en: 'Shipment AWB created · webhook tracking bound to order state', ar: 'إنشاء بوليصة شحن Bosta وربط التتبع بحالة الطلب' },
        latency: '42ms',
      },
      {
        level: 'ok',
        code: 'S3.ETAG',
        message: { en: 'Azure → S3 ETag parity 100% · PG media URLs rewritten (0 broken)', ar: 'تطابق ETag بنسبة 100% وتحديث روابط PostgreSQL بلا أخطاء' },
        latency: '9.6ms',
      },
    ],
  },
  leopard: {
    triggerLabel: { en: 'Ingest 1,000 SKU Batch', ar: 'استيراد دفعة +1,000 منتج' },
    burstMessage: {
      en: 'BATCH COMPLETE · 1,000+ nested variants upserted (-80% onboarding time)',
      ar: 'اكتملت الدفعة · استيراد +1,000 منتج متفرع بتوفير 80% من الوقت',
    },
    phases: [
      {
        en: 'CSV/Excel Stream → Nested product variants parsed in parallel batches',
        ar: 'ملفات CSV/Excel ← تفكيك المتغيرات المتداخلة على دفعات متوازية',
      },
      {
        en: 'MongoDB Upsert → 1,000+ SKUs indexed (-80% manual onboarding time)',
        ar: 'تخزين MongoDB ← فهرسة +1,000 منتج بتقليل 80% من وقت الإدخال',
      },
      {
        en: 'Paymob (3+ Rails) → Checkout settled & fixed-asset depreciation updated',
        ar: 'مدفوعات Paymob (+3 طرق) ← تسوية الدفع وتحديث جداول إهلاك الأصول',
      },
    ],
    auditEvents: [
      {
        level: 'info',
        code: 'CSV.PARSE',
        message: { en: 'Validated 1,048 SKUs & nested variants · 4 chunks x 250', ar: 'التحقق من 1,048 منتجاً ومتغيراتها على 4 دفعات × 250' },
        latency: '27ms',
      },
      {
        level: 'ok',
        code: 'MONGO.BULK',
        message: { en: 'bulkWrite({ ordered: false }) · 1,048 upserted (-80% onboarding)', ar: 'تنفيذ bulkWrite لـ 1,048 منتجاً بتوفير 80% من الوقت' },
        latency: '64ms',
      },
      {
        level: 'warn',
        code: 'LEDGER',
        message: { en: 'Paymob settlement & monthly asset depreciation posted', ar: 'تسوية Paymob وترحيل جداول إهلاك الأصول الشهرية' },
        latency: '11ms',
      },
    ],
  },
  refund: {
    triggerLabel: { en: 'Fire Duplicate Webhook', ar: 'اختبار Webhook مكرر (Idempotency)' },
    burstMessage: {
      en: 'SHIELDED · Duplicate Iyzico event deflected by Idempotency Key (0 double charges)',
      ar: 'تمت الحماية · صد حدث Iyzico المكرر بمفتاح Idempotency (صفر خصم مكرر)',
    },
    phases: [
      {
        en: 'EXPLAIN ANALYZE → Partial composite index beats Seq Scan (-65% latency)',
        ar: 'EXPLAIN ANALYZE ← الفهرس الجزئي يتفوق على Seq Scan بتوفير 65% زمن',
      },
      {
        en: 'Recursive CTE → Nested debit/credit rollups aggregated via window functions',
        ar: 'Recursive CTE ← تجميع المدين والدائن عبر شجرة الحسابات الهرمية',
      },
      {
        en: 'Iyzico Shield → Duplicate webhook bounced · backoff retry protects ledger',
        ar: 'درع Iyzico ← صد الـ Webhook المكرر وحماية الأحداث بإعادة المحاولة',
      },
    ],
    auditEvents: [
      {
        level: 'info',
        code: 'PG.IDX',
        message: { en: 'Index Only Scan · latency dropped 142ms → 49ms (-65%)', ar: 'فحص فهرس جزئي · هبوط الزمن من 142ms إلى 49ms (-65%)' },
        latency: '49ms',
      },
      {
        level: 'guard',
        code: 'IDEMP.HIT',
        message: { en: 'Duplicate Iyzico key ev_9f3a blocked · 0 double charges', ar: 'صد مفتاح Iyzico المكرر ev_9f3a · صفر خصم مكرر' },
        latency: '1.9ms',
      },
      {
        level: 'ok',
        code: 'CTE.ROLLUP',
        message: { en: 'Recursive ledger rollup reconciled across 4 account depths', ar: 'تطابق تجميع الحسابات الهرمية عبر 4 مستويات محاسبية' },
        latency: '12ms',
      },
    ],
  },
  mednet: {
    triggerLabel: { en: 'Simulate Double-Booking', ar: 'محاكاة تضارب حجز متزامن (GIST)' },
    burstMessage: {
      en: 'CONFLICT BLOCKED · PostgreSQL 23P01 exclusion_violation prevented double-booking',
      ar: 'تم منع التداخل · قيد PostgreSQL 23P01 أوقف الحجز المزدوج لحظياً',
    },
    phases: [
      {
        en: 'GIST Exclusion Lock → Concurrent booking rejected (23P01), 0 overlaps',
        ar: 'قيد GIST ← رفض الحجز المتزامن المتداخل (23P01) ومنع التضارب',
      },
      {
        en: 'PostGIS Radar → ST_Distance sweep locating nearby clinics, labs & pharmacies',
        ar: 'رادار PostGIS ← مسح جغرافي لأقرب العيادات والمعامل والصيدليات',
      },
      {
        en: 'LangChain + LangGraph RAG → Query → Pinecone vectors → Gemini/Qwen grounded Q&A',
        ar: 'وكيل LangChain وLangGraph RAG ← استرجاع Pinecone واستدلال Gemini/Qwen',
      },
    ],
    auditEvents: [
      {
        level: 'guard',
        code: 'PG.23P01',
        message: { en: 'EXCLUDE USING GIST rejected overlapping slot · 0 double-bookings', ar: 'قيد GIST رفض الموعد المتداخل (23P01) · صفر تضارب' },
        latency: '2.3ms',
      },
      {
        level: 'info',
        code: 'POSTGIS',
        message: { en: 'ST_DWithin spatial query returned 6 nearby clinics within 3km', ar: 'استعلام PostGIS أرجع 6 عيادات قريبة ضمن نطاق 3 كم' },
        latency: '7.8ms',
      },
      {
        level: 'ok',
        code: 'LANGGRAPH',
        message: { en: 'Pinecone top-4 chunks retrieved → Gemini/Qwen grounded answer', ar: 'استرجاع top-4 من Pinecone وإجابة موثّقة عبر Gemini/Qwen' },
        latency: '310ms',
      },
    ],
  },
};

export const BLUEPRINT_SCENARIOS: BlueprintScenario[] = [
  {
    id: 'bp-erp',
    linkedSystemId: 'namy',
    title: {
      en: 'Multi-Tenant ERP, Inventory & Accounting',
      ar: 'نظام ERP متعدد المستأجرين للمخزون والمحاسبة',
    },
    promptExample: {
      en: 'Go modular monolith connecting warehouse inventory, VAT invoicing, and accounting.',
      ar: 'نظام ERP بلغة Go يربط المخازن بالفواتير والضرائب والقيود المحاسبية.',
    },
    keywords: ['erp', 'commerce', 'store', 'tenant', 'inventory', 'accounting', 'ddd', 'go', 'vat', 'مخازن', 'محاسبة', 'متجر'],
    boundedContexts: {
      en: '8 Go DDD Modules: Catalog, Inventory, Purchasing, Sales, Accounting, CRM, Taxation, and Payments (180+ REST APIs).',
      ar: '8 وحدات Go DDD: الكتالوج، المخزون، المشتريات، المبيعات، المحاسبة، CRM، الضرائب، والمدفوعات (+180 نقطة API).',
    },
    databaseStrategy: {
      en: 'PostgreSQL migrations with Goose + compile-time safe sqlc/pgx queries enforcing atomic stock reservations and journal entries.',
      ar: 'هجرات PostgreSQL عبر Goose واستعلامات آمنة الأنواع بـ sqlc وpgx لضمان تزامن حجز المخزون والقيود المالية.',
    },
    aiRagIntegration: {
      en: 'Python LangGraph operations assistant over OpenAPI specs for natural-language inventory audits and variance reporting.',
      ar: 'مساعد عمليات بـ Python LangGraph فوق عقود OpenAPI لمراجعة المخزون وتلخيص الفروقات المالية باللغة الطبيعية.',
    },
    productionGuarantees: {
      en: 'Stock movements automatically reconcile with inventory valuation, sales invoices, and line-level VAT with zero ledger drift.',
      ar: 'تطابق تلقائي بين حركات المخزون وتقييمه وفواتير المبيعات وضريبة القيمة المضافة لكل بند دون أخطاء حسابية.',
    },
    provenProjects: [
      {
        systemId: 'namy',
        scrollTargetKey: 'proj-namy',
        name: { en: 'Namy', ar: 'Namy' },
        proof: { en: '8 Go DDD modules · 180+ APIs', ar: '8 وحدات Go DDD · +180 نقطة' },
      },
      {
        systemId: 'leopard',
        scrollTargetKey: 'proj-leopard',
        name: { en: 'Leopard', ar: 'Leopard' },
        proof: { en: '-80% onboarding (1,000+ SKUs)', ar: 'توفير 80% (+1,000 منتج)' },
      },
    ],
    recommendedStack: ['Go', 'DDD', 'PostgreSQL', 'sqlc', 'pgx', 'Goose', 'OpenAPI'],
  },
  {
    id: 'bp-ai-health',
    linkedSystemId: 'mednet',
    title: {
      en: 'Concurrency-Safe Booking + Medical RAG',
      ar: 'نظام حجز مانع للتداخل + وكيل RAG طبي',
    },
    promptExample: {
      en: 'Clinic booking system that cannot double-book, finds nearby providers, and answers questions with RAG.',
      ar: 'نظام حجز عيادات يمنع تداخل المواعيد ويبحث عن أقرب المزودين ويجيب بـ RAG.',
    },
    keywords: ['rag', 'ai', 'agent', 'langchain', 'langgraph', 'gemini', 'medical', 'health', 'clinic', 'booking', 'postgis', 'casbin', 'react', 'ذكاء', 'طبي', 'حجز'],
    boundedContexts: {
      en: 'Go (Fiber, GORM) Clinical Core, React/Next.js Portal, PostgreSQL GIST Scheduler, PostGIS Search, Casbin RBAC, and Python LangGraph AI.',
      ar: 'نواة عيادية بـ Go (Fiber وGORM)، واجهة React/Next.js، مجدول GIST، بحث PostGIS، صلاحيات Casbin، وخدمة LangGraph في Python.',
    },
    databaseStrategy: {
      en: 'PostgreSQL EXCLUDE USING GIST constraints on (provider_id, slot_range) inside Go transactions plus PostGIS spatial indexing.',
      ar: 'قيود EXCLUDE USING GIST في PostgreSQL داخل معاملات Go مع فهارس PostGIS الجغرافية.',
    },
    aiRagIntegration: {
      en: 'Python LangChain & LangGraph agentic RAG workflow with structured tool calling, Pinecone retrieval, and Gemini/Qwen reasoning.',
      ar: 'سير عمل Agentic RAG بـ LangChain وLangGraph في Python مع Tool Calling واسترجاع Pinecone واستدلال Gemini/Qwen.',
    },
    productionGuarantees: {
      en: 'ACID zero double-bookings under concurrent traffic, Casbin role isolation, email OTP auth, and grounded medical Q&A.',
      ar: 'صفر تعارض مواعيد تحت الضغط المتزامن، عزل صلاحيات بـ Casbin، تحقق OTP، وإجابات طبية موثّقة.',
    },
    provenProjects: [
      {
        systemId: 'mednet',
        scrollTargetKey: 'exp-mednet',
        name: { en: 'MedNet', ar: 'MedNet' },
        proof: { en: 'GIST + PostGIS + LangGraph RAG', ar: 'قيود GIST + PostGIS + LangGraph RAG' },
      },
    ],
    recommendedStack: ['React', 'Go', 'PostgreSQL', 'PostGIS', 'Python', 'LangChain', 'LangGraph', 'RAG'],
  },
  {
    id: 'bp-fintech',
    linkedSystemId: 'refund',
    title: {
      en: 'Low-Latency Financial API & Webhooks',
      ar: 'واجهات مالية سريعة وWebhooks محصّنة',
    },
    promptExample: {
      en: 'Cut slow PostgreSQL API latency, roll up nested accounts, and block duplicate payment webhooks.',
      ar: 'تسريع استعلامات PostgreSQL البطيئة، تجميع الحسابات الهرمية، ومنع الخصم المكرر.',
    },
    keywords: ['payment', 'refund', 'finance', 'ledger', 'sql', 'postgres', 'postgresql', 'latency', 'slow', 'webhook', 'iyzico', 'stripe', 'دفع', 'مالي', 'بطيء'],
    boundedContexts: {
      en: 'Financial Query Service, Recursive Ledger Reporting Engine, Idempotent Payment Webhook Gateway, and Retry Worker.',
      ar: 'خدمة الاستعلامات المالية، محرك التقارير الهرمية، بوابة Webhooks محصّنة ضد التكرار، ومعالج إعادة المحاولة.',
    },
    databaseStrategy: {
      en: 'EXPLAIN ANALYZE profiling with composite/partial indexes plus recursive CTEs and SQL window functions for debit/credit rollups.',
      ar: 'تحليل EXPLAIN ANALYZE وفهارس مركبة وجزئية مع Recursive CTEs ودوال النوافذ لتجميع المدين والدائن.',
    },
    aiRagIntegration: {
      en: 'Structured AI variance summaries built over read-only vetted financial rollups without exposing mutating SQL.',
      ar: 'طبقة ذكاء اصطناعي منظمة لتلخيص التقارير المالية فوق مخرجات قراءة آمنة ومُحقّقة.',
    },
    productionGuarantees: {
      en: 'Up to 65% lower critical API latency, zero duplicate charges, and zero dropped payment events during upstream spikes.',
      ar: 'تقليل زمن الاستجابة الحرج حتى 65%، صفر عمليات خصم مكررة، وصفر أحداث دفع مفقودة.',
    },
    provenProjects: [
      {
        systemId: 'refund',
        scrollTargetKey: 'exp-refund',
        name: { en: 'Refund API', ar: 'Refund API' },
        proof: { en: '-65% latency + recursive CTEs', ar: 'تقليل 65% زمن + Recursive CTEs' },
      },
    ],
    recommendedStack: ['Node.js', 'PostgreSQL', 'EXPLAIN ANALYZE', 'Recursive CTEs', 'Iyzico', 'Webhooks'],
  },
  {
    id: 'bp-marketplace',
    linkedSystemId: 'genzapp',
    title: {
      en: 'Marketplace Checkout, Bosta & S3 Cutover',
      ar: 'دفع موحد وشحن Bosta وترحيل S3',
    },
    promptExample: {
      en: 'Unify Paymob & Kashier checkout, integrate Bosta shipping, and migrate Azure Blob to AWS S3.',
      ar: 'توحيد Paymob وKashier، ربط شحن Bosta، وترحيل Azure Blob إلى AWS S3.',
    },
    keywords: ['cloud', 'aws', 's3', 'azure', 'migrate', 'bosta', 'shipping', 'kashier', 'paymob', 'whatsapp', 'turnstile', 'شحن', 'ترحيل', 'سحابي'],
    boundedContexts: {
      en: 'Shared Payment Adapter (Paymob/Kashier), Bosta Shipping Service, Scripted S3 Migration Runner, and Turnstile Guard.',
      ar: 'واجهة دفع موحدة (Paymob وKashier)، خدمة شحن Bosta، محرك ترحيل سحابي مؤتمت، وحماية Turnstile.',
    },
    databaseStrategy: {
      en: 'Transactional order/payment state sync in PostgreSQL plus dry-run validated URL rewrites for zero-downtime S3 cutover.',
      ar: 'تزامن ذري لحالة الطلبات والمدفوعات في PostgreSQL مع تحديث روابط السحابة بعد المحاكاة والتحقق.',
    },
    aiRagIntegration: {
      en: 'Automated marketplace content moderation and contextual customer support workflows protected by Cloudflare Turnstile.',
      ar: 'مساعد ذكي لمراجعة محتوى السوق ودعم العملاء مع حماية Cloudflare Turnstile ضد البوتات.',
    },
    productionGuarantees: {
      en: 'Zero broken media links across cloud cutover, synced multi-gateway checkout, and live webhook shipment tracking.',
      ar: 'صفر روابط مكسورة بعد الترحيل السحابي، وتزامن كامل للمدفوعات وتتبع الشحنات الفوري.',
    },
    provenProjects: [
      {
        systemId: 'genzapp',
        scrollTargetKey: 'proj-genzapp',
        name: { en: 'GenZ', ar: 'GenZ' },
        proof: { en: 'Paymob + Kashier + Bosta + S3', ar: 'Paymob وKashier + Bosta + S3' },
      },
    ],
    recommendedStack: ['NestJS', 'Next.js', 'PostgreSQL', 'Paymob', 'Kashier', 'Bosta', 'AWS S3'],
  },
];

export function matchBlueprintScenario(query: string): BlueprintMatchResult {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return { scenario: BLUEPRINT_SCENARIOS[0], matchedKeywords: [], isFallback: true };
  }

  let best = BLUEPRINT_SCENARIOS[0];
  let bestScore = 0;
  let bestMatches: string[] = [];

  for (const scenario of BLUEPRINT_SCENARIOS) {
    let score = 0;
    const matched: string[] = [];
    for (const kw of scenario.keywords) {
      if (normalized.includes(kw)) {
        score += 2;
        matched.push(kw);
      }
    }
    if (scenario.title.en.toLowerCase().includes(normalized) || scenario.title.ar.toLowerCase().includes(normalized)) {
      score += 4;
      matched.push(scenario.title.en);
    }
    if (score > bestScore) {
      bestScore = score;
      best = scenario;
      bestMatches = matched;
    }
  }

  return {
    scenario: best,
    matchedKeywords: bestMatches,
    isFallback: bestScore === 0,
  };
}

export const SKILL_TIERS = {
  coreLabel: {
    en: 'Core Production Stack',
    ar: 'التقنيات الأساسية في الإنتاج',
  },
  coreGroups: [
    {
      label: { en: 'Backend & Data', ar: 'الأنظمة الخلفية والبيانات' },
      primary: 'Go · Node.js · TypeScript · PostgreSQL',
      detail: {
        en: 'DDD modular monoliths, sqlc, pgx, Goose, EXPLAIN ANALYZE tuning, recursive CTEs, GIST constraints, PostGIS, Redis, MongoDB',
        ar: 'معماريات Go DDD، وsqlc وpgx وGoose، وتحسين استعلامات PostgreSQL، وRecursive CTEs، وقيود GIST، وPostGIS، وRedis، وMongoDB',
      },
    },
    {
      label: { en: 'Frontend & Applied AI', ar: 'الواجهات والذكاء الاصطناعي التطبيقي' },
      primary: 'React · Next.js · Python · LangChain · LangGraph · RAG',
      detail: {
        en: 'NestJS, Fiber, Gin, Chi, tool calling, structured outputs, Pinecone vector search, Gemini & Qwen workflows',
        ar: 'NestJS وFiber وGin وChi، وTool Calling والمخرجات المنظمة، وبحث Pinecone، ومسارات Gemini وQwen',
      },
    },
  ],
  supportingLabel: {
    en: 'Supporting Ecosystem & Integrations',
    ar: 'البنية التحتية والتكاملات المساندة',
  },
  supportingRows: [
    {
      category: { en: 'Payments & Logistics', ar: 'المدفوعات والشحن' },
      items: 'Paymob · Kashier · Iyzico · Stripe · Bosta\u00A0Webhooks',
    },
    {
      category: { en: 'Cloud & Architecture', ar: 'السحابة والمعمارية' },
      items: 'AWS (EC2, S3) · Azure Blob · Docker · Nginx · Linux · CI/CD · OpenAPI · Clean\u00A0Architecture',
    },
    {
      category: { en: 'Auth & Security', ar: 'المصادقة والأمان' },
      items: 'OAuth 2.0 · Casbin RBAC · Email OTP · Cloudflare Turnstile ·\u00A0WebSockets',
    },
  ],
};
