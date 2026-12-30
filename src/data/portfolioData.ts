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
  externalUrl?: string;
  linkLabel?: LocalizedText;
  headlineMetric: LocalizedText;
  metricSub: LocalizedText;
  description: LocalizedText;
  highlights: { en: string[]; ar: string[] };
  stack: string[];
  codeSnippet: {
    label: string;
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
    name: string;
    proof: LocalizedText;
  }[];
  recommendedStack: string[];
}

export interface StageSimulationSpec {
  triggerLabel: LocalizedText;
  burstMessage: LocalizedText;
  phases: LocalizedText[];
}

export const PROFILE = {
  name: 'Taha Shabaan',
  email: 'tahashabaan48@gmail.com',
  phone: '+20 114 784 6428',
  github: 'https://github.com/taha-shabaan',
  linkedin: 'https://linkedin.com/in/taha-shabaan',
};

export const WHATSAPP_URL = 'https://wa.me/201147846428?s=t';

export const HERO_STACK_PILLS: { label: string; highlight?: boolean }[] = [
  { label: 'Go' },
  { label: 'Node.js' },
  { label: 'TypeScript' },
  { label: 'React', highlight: true },
  { label: 'PostgreSQL' },
  { label: 'Python' },
  { label: 'LangChain', highlight: true },
  { label: 'LangGraph', highlight: true },
  { label: 'RAG', highlight: true },
];

export const STUDIO_COPY = {
  statusPill: {
    en: 'Building ERP Systems @ Namy · Available for Remote Engineering',
    ar: 'أطوّر أنظمة ERP في Namy · متاح للعمل عن بُعد',
  },
  badge: {
    en: 'Go · Node.js · TypeScript · React · PostgreSQL · Python · LangChain · LangGraph · RAG',
    ar: 'Go · Node.js · TypeScript · React · PostgreSQL · Python · LangChain · LangGraph · RAG',
  },
  name: {
    en: 'Taha Shabaan',
    ar: 'طه شعبان',
  },
  heroHeadlineMain: {
    en: 'AI Software Engineer',
    ar: 'مهندس برمجيات وذكاء اصطناعي',
  },
  heroHeadlineSub: {
    en: 'Requirements to reliable production systems & AI.',
    ar: 'من المتطلبات إلى أنظمة إنتاجية موثوقة وذكاء اصطناعي.',
  },
  aboutMeLabel: {
    en: 'ABOUT ME',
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
  blueprintCta: {
    en: 'Architecture Blueprint',
    ar: 'مولّد المعمارية التفاعلي',
  },
  portraitCaption: {
    en: 'Video Introduction · Egypt · Remote',
    ar: 'مقدمة بالفيديو · مصر · عمل عن بُعد',
  },
  navChapters: {
    intro: { en: 'About', ar: 'نبذة' },
    experience: { en: 'Experience', ar: 'الخبرات' },
    projects: { en: 'Projects', ar: 'المشاريع' },
    blueprint: { en: 'Blueprint', ar: 'المعمارية' },
    skills: { en: 'Skills', ar: 'المهارات' },
  },
  kpis: [
    {
      value: '180+',
      label: { en: 'Go REST Endpoints (8 DDD Modules)', ar: 'نقطة API بلغة Go (8 وحدات DDD)' },
    },
    {
      value: '-65%',
      label: { en: 'Critical PostgreSQL Latency', ar: 'تقليل زمن استعلامات PostgreSQL' },
    },
    {
      value: '0',
      label: { en: 'Double-Bookings (GIST Lock)', ar: 'حجوزات متداخلة (قيود GIST)' },
    },
    {
      value: '-80%',
      label: { en: 'SKU Onboarding (1,000+ SKUs)', ar: 'توفير وقت إدخال (+1,000 منتج)' },
    },
  ],
  sectionHeaders: {
    experienceEyebrow: { en: '01 · EXPERIENCE', ar: '01 · الخبرات العملية' },
    experienceTitle: { en: 'Companies & Engineering Roles', ar: 'الشركات والأدوار الهندسية' },
    experienceSub: {
      en: 'Production backend, full-stack, payment, and AI systems delivered across full-time roles, freelance clients, and healthcare platforms.',
      ar: 'الأنظمة الإنتاجية والمدفوعات والذكاء الاصطناعي التي قمت ببنائها عبر الوظائف بدوام كامل والعمل الحر والمنصات الصحية.',
    },
    projectsEyebrow: { en: '02 · SELECTED PRODUCTION SYSTEMS', ar: '02 · أبرز الأنظمة الإنتاجية' },
    projectsTitle: { en: 'Flagship Commerce & ERP Platforms', ar: 'منصات التجارة والـ ERP الرئيسية' },
    projectsSub: {
      en: 'Three flagship commerce & ERP platforms I engineered — click any card header to open namy.store, genzapp.com, or leopardegy.net, and toggle Impact / Code tabs.',
      ar: 'ثلاث منصات تجارة وERP إنتاجية قمت بهندستها — اضغط على صورة أي مشروع لفتح namy.store أو genzapp.com أو leopardegy.net، وبدّل بين تبويب الإنجازات والكود.',
    },
    blueprintEyebrow: { en: '03 · REQUIREMENTS → PRODUCTION', ar: '03 · من المتطلبات إلى نظام إنتاجي' },
    blueprintTitle: { en: 'Interactive Architecture Blueprint', ar: 'مختبر تحويل المتطلبات إلى معمارية' },
    blueprintSub: {
      en: 'Pick a real-world business requirement or enter keywords to map bounded contexts, database concurrency, and AI/RAG architecture — synced live with the 3D stage.',
      ar: 'اختر سيناريو عمل أو اكتب متطلبات مشروعك لاستعراض تقسيم الوحدات، واستراتيجية قواعد البيانات والتزامن، وتكامل الذكاء الاصطناعي وRAG متزامناً مع العرض ثلاثي الأبعاد.',
    },
    skillsEyebrow: { en: '04 · SKILLS, EDUCATION & CONTACT', ar: '04 · المهارات والتعليم والتواصل' },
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
    en: 'Ready to turn complex requirements into a reliable production system?',
    ar: 'جاهز لتحويل متطلبات مشروعك إلى نظام إنتاجي مستقر ومتكامل مع الذكاء الاصطناعي؟',
  },
  contactBtn: {
    en: 'Email Taha',
    ar: 'مراسلة طه',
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
      en: 'Multi-tenant ERP and commerce platform for small and medium-sized businesses in Egypt and MENA.',
      ar: 'منصة ERP وتجارة إلكترونية متعددة المستأجرين للشركات الصغيرة والمتوسطة في مصر والشرق الأوسط.',
    },
    deliverables: {
      en: [
        'Developed 8 core modules of a Go modular monolith (DDD) with a 180+ endpoint REST API: catalog, inventory, purchasing, sales, accounting, CRM, taxation, and payments.',
        'Connected stock to finance: purchase receipts feed inventory valuation, sales invoices link to accounting, and VAT is calculated on each order and invoice line.',
        'Built warehouse stock, reservation, and transfer workflows, plus variant price history, with PostgreSQL migrations (Goose) and type-safe queries (sqlc, pgx).',
      ],
      ar: [
        'تطوير 8 وحدات أساسية ضمن معمارية Go Modular Monolith (DDD) بواجهة REST تضم أكثر من 180 نقطة اتصال: الكتالوج، المخزون، المشتريات، المبيعات، المحاسبة، CRM، الضرائب، والمدفوعات.',
        'ربط المخزون بالمالية: إيصالات الشراء تغذي تقييم المخزون، وفواتير المبيعات ترتبط بالقيود المحاسبية مع حساب ضريبة القيمة المضافة على كل بند.',
        'بناء مسارات المخازن والحجز والتحويل وسجل أسعار المتغيرات باستخدام هجرات PostgreSQL (Goose) واستعلامات آمنة الأنواع (sqlc وpgx).',
      ],
    },
    stack: ['Go', 'DDD', 'PostgreSQL', 'sqlc', 'pgx', 'Goose', 'REST APIs'],
  },
  {
    id: 'exp-refund',
    company: { en: 'Refund API Platform', ar: 'منصة Refund API المالية' },
    role: { en: 'Backend Developer', ar: 'مطور خلفية (Backend Developer)' },
    employmentType: { en: 'Full-time · Remote', ar: 'دوام كامل · عن بُعد' },
    period: { en: 'Apr 2025 – Jan 2026', ar: 'أبريل 2025 – يناير 2026' },
    linkedSystemId: 'refund',
    summary: {
      en: 'Software house building high-reliability financial backend APIs and payment orchestration.',
      ar: 'شركة برمجيات متخصصة في بناء واجهات خلفية مالية عالية الاعتمادية وأنظمة المدفوعات.',
    },
    deliverables: {
      en: [
        'Cut critical API query latency by up to 65% on Node.js and PostgreSQL endpoints with EXPLAIN ANALYZE profiling, composite and partial indexes, and query rewrites.',
        'Automated financial reports that roll up debits and credits across nested accounts, using recursive CTEs and window functions.',
        'Prevented duplicate charges and lost payment events by integrating Iyzico with idempotent webhook handlers and exponential-backoff retries.',
      ],
      ar: [
        'تقليل زمن استجابة استعلامات Node.js وPostgreSQL الحرجة بنسبة تصل إلى 65% عبر تحليل EXPLAIN ANALYZE والفهارس المركبة والجزئية وإعادة كتابة الاستعلامات.',
        'أتمتة التقارير المالية لتجميع المدين والدائن عبر الحسابات الهرمية المتداخلة باستخدام Recursive CTEs ودوال النوافذ.',
        'منع الخصم المكرر وفقدان أحداث الدفع عبر تكامل Iyzico مع معالجات Webhook محصّنة (Idempotent) وإعادة محاولة بـ Exponential Backoff.',
      ],
    },
    stack: ['Node.js', 'PostgreSQL', 'EXPLAIN ANALYZE', 'Recursive CTEs', 'Window Functions', 'Iyzico'],
  },
  {
    id: 'exp-freelance',
    company: { en: 'Freelance Software Engineer (GenZ & Leopard)', ar: 'مهندس برمجيات مستقل (GenZ وLeopard)' },
    role: { en: 'Backend, Full-Stack & Payments Engineer', ar: 'مهندس أنظمة خلفية وFull-Stack ومدفوعات' },
    employmentType: { en: 'Freelance · Remote', ar: 'عمل حر · عن بُعد' },
    period: { en: 'May 2023 – Present', ar: 'مايو 2023 – حتى الآن' },
    linkedSystemId: 'genzapp',
    summary: {
      en: 'Backend, full-stack, shipping, and payment engineering for production SaaS and e-commerce clients.',
      ar: 'بناء أنظمة الخلفية والـ Full-Stack والمدفوعات والشحن لمنصات SaaS والتجارة الإلكترونية الحية.',
    },
    deliverables: {
      en: [
        'GenZ (genzapp.com): Added Paymob and Kashier behind one shared payment interface, built Bosta shipping integration (pickups, quotes, shipments, webhook tracking), migrated Azure Blob → AWS S3 with zero broken links, and added WhatsApp notifications, moderation, and Cloudflare Turnstile.',
        'Leopard (leopardegy.net): Cut manual product onboarding time by 80% across 1,000+ SKUs with CSV/Excel bulk import of nested variants, integrated Paymob (3+ methods), and built vendor management, financial analytics, and asset depreciation.',
      ],
      ar: [
        'GenZ (genzapp.com): توحيد بوابتي Paymob وKashier خلف واجهة دفع مشتركة، بناء تكامل شحن Bosta الكامل، ترحيل الوسائط من Azure Blob إلى AWS S3 بدون روابط مكسورة، وإضافة إشعارات WhatsApp وحماية Cloudflare Turnstile.',
        'Leopard (leopardegy.net): تقليص وقت إدخال المنتجات بنسبة 80% لأكثر من 1,000 منتج متفرع عبر استيراد CSV/Excel، وربط Paymob (+3 طرق دفع) مع إدارة الموردين والتحليلات المالية وإهلاك الأصول.',
      ],
    },
    stack: ['React', 'Next.js', 'NestJS', 'Node.js', 'PostgreSQL', 'MongoDB', 'Paymob', 'Kashier', 'Bosta', 'AWS S3'],
  },
  {
    id: 'exp-mednet',
    company: { en: 'Medical Network (MedNet)', ar: 'الشبكة الطبية — MedNet' },
    role: { en: 'Software Engineer (Volunteer)', ar: 'مهندس برمجيات (تطوعي)' },
    employmentType: { en: 'Volunteer · Remote', ar: 'تطوعي · عن بُعد' },
    period: { en: 'Feb 2026 – May 2026', ar: 'فبراير 2026 – مايو 2026' },
    linkedSystemId: 'mednet',
    summary: {
      en: 'Healthcare platform connecting patients, clinics, hospitals, pharmacies, and labs using Go (Fiber, GORM), PostgreSQL, and Python AI.',
      ar: 'منصة رعاية صحية تربط المرضى بالعيادات والمستشفيات والصيدليات والمعامل باستخدام Go (Fiber وGORM) وPostgreSQL وPython.',
    },
    deliverables: {
      en: [
        'Prevented double bookings under concurrent requests with PostgreSQL exclusion constraints (EXCLUDE USING GIST) and Go transactions.',
        'Built nearby-provider search (PostGIS), prescriptions, diagnostic orders, role-based access (Casbin), and email OTP.',
        'Built an agentic RAG assistant in Python that answers patients’ medical questions, using LangGraph, tool calling, Gemini, Qwen, and Pinecone.',
      ],
      ar: [
        'منع تضارب الحجوزات تحت الطلبات المتزامنة باستخدام قيود الاستبعاد في PostgreSQL (EXCLUDE USING GIST) ومعاملات Go.',
        'بناء البحث عن أقرب مزودي الخدمة عبر PostGIS، والروشتات، وطلبات التحاليل، والتحكم بالصلاحيات (Casbin)، والتحقق عبر البريد الإلكتروني OTP.',
        'تطوير مساعد طبي ذكي بـ Agentic RAG في Python للإجابة على أسئلة المرضى باستخدام LangGraph وTool Calling وGemini وQwen وPinecone.',
      ],
    },
    stack: ['Go', 'Fiber', 'GORM', 'PostgreSQL', 'PostGIS', 'Casbin', 'Python', 'LangChain', 'LangGraph', 'RAG', 'Gemini', 'Qwen', 'Pinecone'],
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
    metricSub: {
      en: 'Go · PostgreSQL · Goose · sqlc · pgx · Stock-to-Finance & VAT',
      ar: 'Go · PostgreSQL · Goose · sqlc · pgx · ربط المخزون بالمحاسبة والضريبة',
    },
    description: {
      en: 'Developed 8 core modules of a Go DDD modular monolith (catalog, inventory, purchasing, sales, accounting, CRM, taxation, and payments) connecting warehouse stock directly to accounting journals and line-level VAT.',
      ar: 'تطوير 8 وحدات أساسية ضمن معمارية Go DDD (الكتالوج، المخزون، المشتريات، المبيعات، المحاسبة، CRM، الضرائب، والمدفوعات) مع ربط مباشر لحركة المخازن بالتقييم المالي والقيود وضريبة القيمة المضافة.',
    },
    highlights: {
      en: [
        '180+ endpoint REST API spanning 8 isolated Go bounded contexts.',
        'Purchase receipts feed inventory valuation; sales invoices post directly to accounting with line-level VAT.',
        'Warehouse stock, reservation, transfer workflows & variant price history via Goose, sqlc, and pgx.',
      ],
      ar: [
        'واجهة REST بأكثر من 180 نقطة اتصال موزعة على 8 وحدات معزولة بلغة Go.',
        'ربط إيصالات الشراء بتقييم المخزون وفواتير المبيعات بالمحاسبة وحساب ضريبة القيمة المضافة لكل بند.',
        'مسارات المخازن والحجز والتحويل وسجل أسعار المتغيرات عبر Goose وsqlc وpgx.',
      ],
    },
    stack: ['Go', 'DDD', 'PostgreSQL', 'sqlc', 'pgx', 'Goose', 'REST APIs'],
    codeSnippet: {
      label: 'Go Modular Monolith — Stock-to-Finance Wiring',
      language: 'go',
      code: `// 8 core DDD modules sharing typed sqlc/pgx contracts
catalog.Register(router, queries)
inventory.Register(router, queries, valuationLedger)
purchasing.Register(router, queries, inventory.OnReceipt)
sales.Register(router, queries, accounting.OnInvoice, vat.CalcLine)`,
    },
  },
  {
    id: 'genzapp',
    code: 'SYS-02',
    name: 'GenZ',
    tagline: {
      en: 'Wellness Platform, Unified Payments, Bosta Shipping & S3 Cutover',
      ar: 'منصة وسوق متكامل بمدفوعات موحدة وشحن Bosta وترحيل S3',
    },
    category: { en: 'NestJS · Next.js · PostgreSQL · Payments & Shipping', ar: 'NestJS · Next.js · مدفوعات وشحن وسحابة' },
    period: { en: 'May 2023 – Present', ar: 'مايو 2023 – حتى الآن' },
    imagePath: '/projects/genzapp.svg',
    externalUrl: 'https://genzapp.com',
    linkLabel: { en: 'genzapp.com', ar: 'genzapp.com' },
    headlineMetric: { en: 'Unified Checkout + 0 Broken S3 Links', ar: 'دفع موحّد + صفر روابط S3 مكسورة' },
    metricSub: {
      en: 'Paymob + Kashier · Bosta Shipping · Azure Blob → AWS S3 · WhatsApp · Turnstile',
      ar: 'Paymob وKashier · شحن Bosta · ترحيل Azure → S3 · إشعارات WhatsApp · Turnstile',
    },
    description: {
      en: 'Production wellness platform and marketplace engineered with a shared Paymob/Kashier payment interface, end-to-end Bosta shipping webhooks, zero-broken-link Azure-to-S3 media migration, WhatsApp notifications, and Cloudflare Turnstile protection.',
      ar: 'منصة وسوق إلكتروني إنتاجي يجمع بوابتي Paymob وKashier خلف واجهة دفع موحدة، وتكامل شحن Bosta الكامل، وترحيل الوسائط من Azure Blob إلى AWS S3 بدون روابط مكسورة، وإشعارات WhatsApp وحماية Cloudflare Turnstile.',
    },
    highlights: {
      en: [
        'Unified Paymob and Kashier behind one shared payment interface keeping order & payment status in sync.',
        'Built full Bosta shipping integration: pickup locations, quotes, shipments, and webhook-driven order tracking.',
        'Migrated media from Azure Blob Storage to AWS S3 with zero broken links (dry run, validation, DB URL rewrite), plus WhatsApp notifications, moderation, and Cloudflare Turnstile.',
      ],
      ar: [
        'دمج Paymob وKashier خلف واجهة دفع مشتركة تضمن تزامن حالة الطلب والدفع بدقة.',
        'بناء تكامل شحن Bosta: مواقع الاستلام، عروض الأسعار، إنشاء الشحنات، وتتبع الطلبات عبر Webhooks.',
        'ترحيل الوسائط من Azure Blob إلى AWS S3 بلا روابط مكسورة مع إشعارات WhatsApp والرقابة وحماية Cloudflare Turnstile.',
      ],
    },
    stack: ['React', 'Next.js', 'NestJS', 'PostgreSQL', 'Paymob', 'Kashier', 'Bosta', 'AWS S3', 'Azure Blob', 'Turnstile'],
    codeSnippet: {
      label: 'Shared Payment Adapter + Verified S3 Cutover',
      language: 'ts',
      code: `interface CheckoutGateway { createIntent(order: Order): Promise<PaymentSession>; }
// Unified Paymob & Kashier state sync + Bosta webhook tracking
await migrateMediaAzureToS3({ dryRunFirst: true, verifyEtag: true, rewriteDbUrls: true });`,
    },
  },
  {
    id: 'leopard',
    code: 'SYS-03',
    name: 'Leopard',
    tagline: {
      en: 'ERP, CRM & E-Commerce Platform with Bulk SKU Pipelines',
      ar: 'منصة ERP وCRM للتجارة الإلكترونية واستيراد المنتجات بالجملة',
    },
    category: { en: 'Node.js · MongoDB · Paymob · ERP/CRM', ar: 'Node.js · MongoDB · Paymob · ERP/CRM' },
    period: { en: 'May 2023 – Present', ar: 'مايو 2023 – حتى الآن' },
    imagePath: '/projects/leopard.svg',
    externalUrl: 'https://leopardegy.net',
    linkLabel: { en: 'leopardegy.net', ar: 'leopardegy.net' },
    headlineMetric: { en: '-80% Onboarding (1,000+ SKUs)', ar: 'توفير 80% في إدخال +1,000 منتج' },
    metricSub: {
      en: 'Node.js · MongoDB · CSV/Excel Nested Variant Import · Paymob (3+ Methods)',
      ar: 'Node.js · MongoDB · استيراد CSV/Excel للمنتجات المتفرعة · Paymob (+3 طرق دفع)',
    },
    description: {
      en: 'ERP, CRM, and e-commerce platform automating nested product variant ingestion across 1,000+ SKUs alongside multi-method Paymob checkout, vendor management, financial analytics, and asset depreciation.',
      ar: 'منصة ERP وCRM وتجارة إلكترونية أتمتت إدخال أكثر من 1,000 منتج متفرع عبر CSV/Excel، مع ربط Paymob (+3 وسائل دفع) وإدارة الموردين والتحليلات المالية وإهلاك الأصول.',
    },
    highlights: {
      en: [
        'Cut manual product onboarding time by 80% across 1,000+ SKUs via CSV/Excel bulk import of nested variants.',
        'Integrated Paymob (3+ payment methods) alongside vendor management, financial analytics, and asset depreciation.',
      ],
      ar: [
        'تقليص وقت إدخال المنتجات اليدوي بنسبة 80% لأكثر من 1,000 منتج متفرع عبر استيراد CSV/Excel.',
        'تكامل Paymob بأكثر من 3 وسائل دفع مع إدارة الموردين والتحليلات المالية وإهلاك الأصول.',
      ],
    },
    stack: ['Node.js', 'MongoDB', 'CSV/Excel Pipelines', 'Paymob', 'ERP/CRM', 'Asset Depreciation'],
    codeSnippet: {
      label: 'Nested SKU Bulk Import Pipeline',
      language: 'ts',
      code: `await ingestNestedSkuWorkbook(csvStream, {
  batchSize: 250,
  upsertTarget: mongo.collection('products'),
}); // -80% manual onboarding across 1,000+ SKUs`,
    },
  },
];

export const STAGE_METADATA: Record<SystemId, { code: string; name: string; sub: string }> = {
  namy: { code: 'SYS-01', name: 'Namy', sub: 'Go DDD · 8 Core Modules · 180+ Endpoints' },
  genzapp: { code: 'SYS-02', name: 'GenZ', sub: 'Paymob + Kashier · Bosta · Azure → AWS S3' },
  leopard: { code: 'SYS-03', name: 'Leopard', sub: '1,000+ SKUs (-80%) · Paymob · ERP/CRM' },
  refund: { code: 'EXP-02', name: 'Refund API Platform', sub: '-65% PG Latency · Recursive CTEs · Iyzico' },
  mednet: { code: 'EXP-04', name: 'Medical Network (MedNet)', sub: 'GIST · PostGIS · Casbin · LangChain / LangGraph RAG' },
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
        en: '[1/3] Purchase Receipt → Warehouse rack stock valuation updated (Goose / sqlc)',
        ar: '[1/3] إيصال شراء ← تحديث تقييم المخزون ورفوف المستودع (Goose / sqlc)',
      },
      {
        en: '[2/3] Sales Order → Inventory reservation locked across warehouse transfer',
        ar: '[2/3] أمر بيع ← قفل حجز المخزون والتحويل بين المخازن',
      },
      {
        en: '[3/3] Invoice Issued → Line-level VAT computed & Accounting journal posted',
        ar: '[3/3] إصدار الفاتورة ← حساب ضريبة القيمة المضافة وترحيل القيد المحاسبي',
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
        en: '[1/3] Paymob + Kashier merged behind one shared payment interface',
        ar: '[1/3] دمج Paymob وKashier خلف واجهة دفع موحدة ومتزامنة',
      },
      {
        en: '[2/3] Bosta Shipping → Pickup, quote & live webhook parcel tracking active',
        ar: '[2/3] شحن Bosta ← استلام وعرض سعر وتتبع الشحنة عبر Webhooks',
      },
      {
        en: '[3/3] Azure Blob → AWS S3 ETag verified & PostgreSQL URLs rewritten (0 broken)',
        ar: '[3/3] ترحيل Azure → AWS S3 مع تحقق ETag وتحديث روابط PostgreSQL بلا أخطاء',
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
        en: '[1/3] CSV/Excel Stream → Nested product variants parsed in parallel batches',
        ar: '[1/3] ملفات CSV/Excel ← تفكيك المتغيرات المتداخلة على دفعات متوازية',
      },
      {
        en: '[2/3] MongoDB Upsert → 1,000+ SKUs indexed (-80% manual onboarding time)',
        ar: '[2/3] تخزين MongoDB ← فهرسة +1,000 منتج بتقليل 80% من وقت الإدخال',
      },
      {
        en: '[3/3] Paymob (3+ Rails) → Checkout settled & fixed-asset depreciation updated',
        ar: '[3/3] مدفوعات Paymob (+3 طرق) ← تسوية الدفع وتحديث جداول إهلاك الأصول',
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
        en: '[1/3] EXPLAIN ANALYZE → Partial composite index beats Seq Scan (-65% latency)',
        ar: '[1/3] EXPLAIN ANALYZE ← الفهرس الجزئي يتفوق على Seq Scan بتوفير 65% زمن',
      },
      {
        en: '[2/3] Recursive CTE → Nested debit/credit rollups aggregated via window functions',
        ar: '[2/3] Recursive CTE ← تجميع المدين والدائن عبر شجرة الحسابات الهرمية',
      },
      {
        en: '[3/3] Iyzico Shield → Duplicate webhook bounced · backoff retry protects ledger',
        ar: '[3/3] درع Iyzico ← صد الـ Webhook المكرر وحماية الأحداث بإعادة المحاولة',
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
        en: '[1/3] GIST Exclusion Lock → Concurrent booking rejected (23P01), 0 overlaps',
        ar: '[1/3] قيد GIST ← رفض الحجز المتزامن المتداخل (23P01) ومنع التضارب',
      },
      {
        en: '[2/3] PostGIS Radar → ST_Distance sweep locating nearby clinics, labs & pharmacies',
        ar: '[2/3] رادار PostGIS ← مسح جغرافي لأقرب العيادات والمعامل والصيدليات',
      },
      {
        en: '[3/3] LangChain + LangGraph RAG → Query → Pinecone vectors → Gemini/Qwen grounded Q&A',
        ar: '[3/3] وكيل LangChain وLangGraph RAG ← استرجاع Pinecone واستدلال Gemini/Qwen',
      },
    ],
  },
};

export const BLUEPRINT_SCENARIOS: BlueprintScenario[] = [
  {
    id: 'bp-erp',
    linkedSystemId: 'namy',
    title: {
      en: 'Multi-Tenant ERP, Inventory & Accounting Core',
      ar: 'نظام ERP متعدد المستأجرين للمخزون والمحاسبة',
    },
    promptExample: {
      en: 'Design a Go modular monolith connecting warehouse inventory, purchasing receipts, VAT invoicing, and accounting.',
      ar: 'تصميم نظام ERP بلغة Go يربط المخازن وإيصالات الشراء بالفواتير والضرائب والقيود المحاسبية.',
    },
    keywords: ['erp', 'commerce', 'store', 'tenant', 'inventory', 'accounting', 'ddd', 'go', 'vat', 'مخازن', 'محاسبة', 'متجر'],
    boundedContexts: {
      en: '8 Core Go DDD Modules: Catalog, Inventory, Purchasing, Sales, Accounting, CRM, Taxation, and Payments (180+ REST endpoints).',
      ar: '8 وحدات Go DDD أساسية: الكتالوج، المخزون، المشتريات، المبيعات، المحاسبة، CRM، الضرائب، والمدفوعات (+180 نقطة اتصال).',
    },
    databaseStrategy: {
      en: 'PostgreSQL migrations with Goose + compile-time safe sqlc/pgx queries enforcing atomic stock reservations, transfers, and journal entries.',
      ar: 'هجرات PostgreSQL عبر Goose واستعلامات آمنة الأنواع بـ sqlc وpgx لضمان تزامن حجز المخزون والتحويلات والقيود المالية.',
    },
    aiRagIntegration: {
      en: 'Attach a Python LangGraph operations assistant over OpenAPI specs for natural-language inventory audits and variance summaries.',
      ar: 'إضافة مساعد عمليات بـ Python LangGraph فوق عقود OpenAPI لمراجعة المخزون وتلخيص الفروقات المالية باللغة الطبيعية.',
    },
    productionGuarantees: {
      en: 'Stock movements automatically reconcile with inventory valuation, sales invoices, and line-level VAT with zero drift.',
      ar: 'تطابق تلقائي بين حركات المخزون وتقييمه وفواتير المبيعات وضريبة القيمة المضافة لكل بند دون أخطاء حسابية.',
    },
    provenProjects: [
      {
        systemId: 'namy',
        scrollTargetKey: 'proj-namy',
        name: 'Namy',
        proof: { en: '8 Go DDD modules · 180+ endpoints', ar: '8 وحدات Go DDD · +180 نقطة API' },
      },
      {
        systemId: 'leopard',
        scrollTargetKey: 'proj-leopard',
        name: 'Leopard',
        proof: { en: '-80% onboarding across 1,000+ SKUs', ar: 'توفير 80% لإدخال +1,000 منتج' },
      },
    ],
    recommendedStack: ['Go', 'DDD', 'PostgreSQL', 'sqlc', 'pgx', 'Goose', 'OpenAPI'],
  },
  {
    id: 'bp-ai-health',
    linkedSystemId: 'mednet',
    title: {
      en: 'Concurrency-Safe Booking + Agentic Medical RAG',
      ar: 'نظام حجز مانع للتداخل + وكيل Agentic RAG',
    },
    promptExample: {
      en: 'Build a clinic booking system that cannot double-book, finds nearby providers, and answers patient questions with RAG.',
      ar: 'بناء نظام حجز عيادات يمنع تداخل المواعيد، يبحث عن أقرب المزودين، ويجيب عن أسئلة المرضى بـ RAG.',
    },
    keywords: ['rag', 'ai', 'agent', 'langchain', 'langgraph', 'gemini', 'medical', 'health', 'clinic', 'booking', 'postgis', 'casbin', 'react', 'ذكاء', 'طبي', 'حجز'],
    boundedContexts: {
      en: 'Go (Fiber, GORM) Clinical Core, React/Next.js Portal, PostgreSQL GIST Scheduler, PostGIS Geospatial Search, Casbin RBAC, Python LangChain/LangGraph AI Service.',
      ar: 'نواة عيادية بـ Go (Fiber وGORM)، واجهة React/Next.js، مجدول GIST في PostgreSQL، بحث جغرافي PostGIS، صلاحيات Casbin، وخدمة LangChain/LangGraph في Python.',
    },
    databaseStrategy: {
      en: 'PostgreSQL EXCLUDE USING GIST constraints on (provider_id, slot_range) inside Go transactions + PostGIS spatial indexing.',
      ar: 'قيود EXCLUDE USING GIST في PostgreSQL داخل معاملات Go مع فهارس PostGIS الجغرافية.',
    },
    aiRagIntegration: {
      en: 'Python LangChain & LangGraph agentic RAG workflow with structured tool calling, Pinecone vector retrieval, and Gemini/Qwen reasoning.',
      ar: 'سير عمل Agentic RAG بـ LangChain وLangGraph في Python مع Tool Calling واسترجاع متجهي من Pinecone واستدلال عبر Gemini وQwen.',
    },
    productionGuarantees: {
      en: 'ACID zero double-bookings under concurrent load, Casbin role isolation, email OTP auth, and grounded medical Q&A.',
      ar: 'صفر تعارض مواعيد تحت الضغط المتزامن، عزل صلاحيات بـ Casbin، تحقق OTP، وإجابات طبية موثّقة.',
    },
    provenProjects: [
      {
        systemId: 'mednet',
        scrollTargetKey: 'exp-mednet',
        name: 'MedNet (Experience)',
        proof: { en: 'GIST + PostGIS + LangChain/LangGraph RAG', ar: 'قيود GIST + PostGIS + LangChain/LangGraph RAG' },
      },
    ],
    recommendedStack: ['React', 'Go', 'PostgreSQL', 'PostGIS', 'Python', 'LangChain', 'LangGraph', 'RAG', 'Pinecone'],
  },
  {
    id: 'bp-fintech',
    linkedSystemId: 'refund',
    title: {
      en: 'Low-Latency Financial API & Idempotent Webhooks',
      ar: 'واجهات مالية سريعة ومعالجة مدفوعات بدون تكرار',
    },
    promptExample: {
      en: 'Cut slow PostgreSQL API latency, roll up nested ledger accounts, and stop duplicate payment charges from retries.',
      ar: 'تسريع استعلامات PostgreSQL البطيئة، تجميع الحسابات الهرمية، ومنع الخصم المكرر في المدفوعات.',
    },
    keywords: ['payment', 'refund', 'finance', 'ledger', 'sql', 'latency', 'slow', 'webhook', 'iyzico', 'stripe', 'دفع', 'مالي', 'بطيء'],
    boundedContexts: {
      en: 'Financial Query Service, Recursive Ledger Reporting Engine, Idempotent Payment Webhook Gateway, Retry Worker.',
      ar: 'خدمة الاستعلامات المالية، محرك التقارير الهرمية، بوابة Webhooks محصّنة ضد التكرار، ومعالج إعادة المحاولة.',
    },
    databaseStrategy: {
      en: 'EXPLAIN ANALYZE profiling + composite & partial indexes + recursive CTEs and SQL window functions for debit/credit rollups.',
      ar: 'تحليل EXPLAIN ANALYZE وفهارس مركبة وجزئية مع Recursive CTEs ودوال النوافذ لتجميع المدين والدائن.',
    },
    aiRagIntegration: {
      en: 'Structured AI anomaly summary layer reading vetted financial rollups without exposing raw mutating SQL.',
      ar: 'طبقة ذكاء اصطناعي منظمة لتلخيص التقارير المالية والشذوذات فوق مخرجات قراءة آمنة ومُحقّقة.',
    },
    productionGuarantees: {
      en: 'Up to 65% lower critical API latency, zero duplicate charges, and zero lost payment events on upstream spikes.',
      ar: 'تقليل زمن الاستجابة الحرج حتى 65%، صفر عمليات خصم مكررة، وصفر أحداث دفع مفقودة.',
    },
    provenProjects: [
      {
        systemId: 'refund',
        scrollTargetKey: 'exp-refund',
        name: 'Refund API (Experience)',
        proof: { en: '-65% latency + recursive CTEs + Iyzico', ar: 'تقليل 65% زمن استجابة + Recursive CTEs' },
      },
    ],
    recommendedStack: ['Node.js', 'PostgreSQL', 'EXPLAIN ANALYZE', 'Recursive CTEs', 'Iyzico', 'Webhooks'],
  },
  {
    id: 'bp-marketplace',
    linkedSystemId: 'genzapp',
    title: {
      en: 'Live Marketplace Checkout, Shipping & S3 Migration',
      ar: 'سوق إلكتروني بمدفوعات موحدة وشحن وترحيل S3',
    },
    promptExample: {
      en: 'Unify Paymob & Kashier checkout, integrate Bosta shipping webhooks, and migrate Azure Blob media to AWS S3.',
      ar: 'توحيد Paymob وKashier في واجهة دفع واحدة، ربط شحن Bosta، وترحيل ملفات Azure Blob إلى AWS S3.',
    },
    keywords: ['cloud', 'aws', 's3', 'azure', 'migrate', 'bosta', 'shipping', 'kashier', 'paymob', 'whatsapp', 'turnstile', 'شحن', 'ترحيل', 'سحابي'],
    boundedContexts: {
      en: 'Shared Payment Adapter (Paymob/Kashier), Bosta Shipping Service, Scripted Cloud Migration Runner, WhatsApp & Moderation Engine.',
      ar: 'واجهة دفع موحدة (Paymob وKashier)، خدمة شحن Bosta، محرك ترحيل سحابي مؤتمت، ونظام إشعارات WhatsApp والرقابة.',
    },
    databaseStrategy: {
      en: 'Transactional order/payment status synchronization in PostgreSQL + dry-run validated database URL rewrites for S3 cutover.',
      ar: 'تزامن ذري لحالة الطلبات والمدفوعات في PostgreSQL مع تحديث روابط السحابة بعد المحاكاة والتحقق.',
    },
    aiRagIntegration: {
      en: 'Automated marketplace content moderation assistance and contextual customer support workflows with Turnstile bot defense.',
      ar: 'مساعد ذكي لمراجعة محتوى السوق ودعم العملاء مع حماية Cloudflare Turnstile ضد البوتات.',
    },
    productionGuarantees: {
      en: 'Zero broken media links across cloud migration, synced multi-gateway checkout, and real-time webhook shipment tracking.',
      ar: 'صفر روابط مكسورة بعد الترحيل السحابي، وتزامن كامل للمدفوعات وتتبع الشحنات الفوري.',
    },
    provenProjects: [
      {
        systemId: 'genzapp',
        scrollTargetKey: 'proj-genzapp',
        name: 'GenZ',
        proof: { en: 'Paymob + Kashier + Bosta + Azure → S3', ar: 'Paymob وKashier + Bosta + ترحيل S3' },
      },
    ],
    recommendedStack: ['NestJS', 'Next.js', 'PostgreSQL', 'Paymob', 'Kashier', 'Bosta', 'AWS S3', 'Turnstile'],
  },
];

export function matchBlueprintScenario(query: string): BlueprintScenario {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return BLUEPRINT_SCENARIOS[0];

  let best = BLUEPRINT_SCENARIOS[0];
  let bestScore = -1;

  for (const scenario of BLUEPRINT_SCENARIOS) {
    let score = 0;
    for (const kw of scenario.keywords) {
      if (normalized.includes(kw)) score += 2;
    }
    if (scenario.title.en.toLowerCase().includes(normalized) || scenario.title.ar.includes(normalized)) {
      score += 4;
    }
    if (score > bestScore) {
      bestScore = score;
      best = scenario;
    }
  }
  return best;
}

export const BILINGUAL_SKILL_GROUPS = [
  {
    group: { en: 'Languages', ar: 'لغات البرمجة' },
    items: ['Go', 'TypeScript', 'JavaScript', 'Python', 'SQL'],
  },
  {
    group: { en: 'Backend & Web', ar: 'الباك-إند والويب' },
    items: ['Node.js', 'NestJS', 'Express.js', 'Chi', 'Gin', 'Fiber', 'REST APIs', 'WebSockets', 'Webhooks', 'OAuth 2.0', 'React', 'Next.js'],
  },
  {
    group: { en: 'Data & Databases', ar: 'قواعد البيانات' },
    items: ['PostgreSQL (query tuning, indexing, recursive CTEs, PostGIS)', 'Redis', 'MongoDB', 'sqlc', 'pgx', 'GORM', 'Goose'],
  },
  {
    group: { en: 'AI & Agentic RAG', ar: 'الذكاء الاصطناعي وRAG' },
    items: ['LangGraph', 'LangChain', 'RAG', 'Tool Calling', 'Structured Outputs', 'Gemini', 'Qwen', 'Pinecone'],
  },
  {
    group: { en: 'Architecture & Cloud', ar: 'المعمارية والسحابة' },
    items: ['DDD', 'Clean Architecture', 'OpenAPI/Swagger', 'AWS (EC2, S3)', 'Azure', 'Docker', 'Nginx', 'Linux', 'CI/CD'],
  },
  {
    group: { en: 'Payments & Shipping', ar: 'المدفوعات والشحن' },
    items: ['Paymob', 'Kashier', 'Iyzico', 'Stripe', 'Bosta'],
  },
];
