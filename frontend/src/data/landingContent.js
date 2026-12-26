export const TRUST_PILLARS = [
  {
    id: 'transparent',
    title: 'Explainable Recommendations',
    description:
      'Designed to pair agronomic reasoning with clear next steps rather than opaque black-box outputs.',
    icon: 'ShieldCheck',
  },
  {
    id: 'accessible',
    title: 'Field-First Accessibility',
    description:
      'Built for readable layouts, low-friction navigation, and multilingual support across mobile and desktop screens.',
    icon: 'Globe',
  },
  {
    id: 'stewardship',
    title: 'Privacy-Minded Stewardship',
    description:
      'Structured so growers, students, and partner organizations retain clear ownership of their field notes and records.',
    icon: 'Lock',
  },
  {
    id: 'connected',
    title: 'Shared Agritech Ecosystem',
    description:
      'Connects practical day-to-day farming needs with student research and sustainable supply-chain planning.',
    icon: 'Sprout',
  },
]

export const PLATFORM_FEATURES = [
  {
    slug: 'ai-crop-doctor',
    title: 'AI Crop Doctor',
    tag: 'Plant Health',
    icon: 'Microscope',
    summary:
      'Structured symptom triage and visual crop-care guidance to help identify common stress, nutrient, and pest patterns early.',
    highlights: [
      'Guided leaf & crop symptom checklist',
      'Preventive care & follow-up notes',
      'Built for field-ready mobile viewing',
    ],
  },
  {
    slug: 'smart-crop-planner',
    title: 'Smart Crop Planner',
    tag: 'Seasonal Planning',
    icon: 'CalendarRange',
    summary:
      'Organize sowing windows, irrigation reminders, and crop rotation cycles tailored to local seasonal calendars.',
    highlights: [
      'Stage-by-stage seasonal timelines',
      'Soil & rotation planning structure',
      'Clear task readiness milestones',
    ],
  },
  {
    slug: 'market-intelligence',
    title: 'Market Intelligence',
    tag: 'Commercial Clarity',
    icon: 'TrendingUp',
    summary:
      'Bring regional market context, demand trends, and harvest timing considerations together before selling produce.',
    highlights: [
      'Regional crop demand comparison views',
      'Harvest-to-market readiness planning',
      'Structured storage & dispatch notes',
    ],
  },
  {
    slug: 'multilingual-ai-assistant',
    title: 'Multilingual AI Assistant',
    tag: 'Inclusive Access',
    icon: 'Languages',
    summary:
      'Designed around clear, everyday agricultural explanations in multiple regional languages so technical terms never block action.',
    highlights: [
      'Multi-language interface architecture',
      'Plain-language agronomic terminology',
      'Consistent workflow across regions',
    ],
  },
  {
    slug: 'student-innovation-hub',
    title: 'Student Innovation Hub',
    tag: 'Education & Research',
    icon: 'GraduationCap',
    summary:
      'A dedicated learning space for agricultural students and researchers to explore real-world agronomy workflows and project templates.',
    highlights: [
      'Structured field-study frameworks',
      'Sustainable agritech case outlines',
      'Collaborative innovation readiness',
    ],
  },
  {
    slug: 'company-intelligence',
    title: 'Company Intelligence',
    tag: 'Agribusiness Ops',
    icon: 'Building2',
    summary:
      'Equip co-ops, food brands, and input partners with organized regional crop readiness and sustainable sourcing visibility.',
    highlights: [
      'Grower network coordination views',
      'Seasonal supply alignment tools',
      'Traceability-ready workflow structure',
    ],
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Workspace Role',
    description:
      'Select whether you are exploring as a farmer, agricultural student, or agribusiness team to tailor your workflow.',
    icon: 'Compass',
  },
  {
    step: '02',
    title: 'Organize Field & Crop Context',
    description:
      'Capture crop type, growth stage, local language preference, and seasonal goals in a clean, guided structure.',
    icon: 'Layers',
  },
  {
    step: '03',
    title: 'Review Actionable Modules',
    description:
      'Navigate seamlessly across Crop Doctor, Smart Planner, and Market Intelligence modules built around clear decisions.',
    icon: 'Sparkles',
  },
  {
    step: '04',
    title: 'Refine Across Every Season',
    description:
      'Keep structured notes across planting, care, and harvest so insights improve season after season.',
    icon: 'Repeat',
  },
]

export const AUDIENCE_SEGMENTS = [
  {
    id: 'farmers',
    role: 'For Farmers & Growers',
    headline: 'Practical clarity from sowing to harvest',
    description:
      'Designed to reduce guesswork in the field with readable crop-care checklists, seasonal calendars, and language-friendly workflows.',
    icon: 'Tractor',
    ctaLabel: 'Join Farmer Waitlist Preview',
    ctaHref: '/register?role=farmer',
    benefits: [
      'Quickly review leaf and soil care guidance without cluttered dashboards',
      'Keep planting, input, and harvest milestones organized by plot',
      'Prepare harvest timing with clearer market readiness context',
    ],
  },
  {
    id: 'students',
    role: 'For Students & Researchers',
    headline: 'Bridge classroom agronomy with field technology',
    description:
      'Explore modern agritech architecture, structured crop planning templates, and sustainable agriculture workflows built for learners.',
    icon: 'BookOpenCheck',
    ctaLabel: 'Explore Student Access Preview',
    ctaHref: '/register?role=student',
    benefits: [
      'Study how crop diagnostics, planning, and market signals connect',
      'Structure field observations and capstone agritech concepts cleanly',
      'Collaborate around open, sustainable agriculture principles',
    ],
  },
  {
    id: 'companies',
    role: 'For Agribusinesses & Co-ops',
    headline: 'Coordinate grower networks with transparent workflows',
    description:
      'Support partner farms, extension teams, and sourcing planners through unified seasonal visibility and consistent agronomic standards.',
    icon: 'Factory',
    ctaLabel: 'Request Company Preview',
    ctaHref: '/register?role=company',
    benefits: [
      'Align seasonal crop planning across regional grower communities',
      'Standardize field advisory and sustainability documentation',
      'Prepare API-ready integrations as backend modules roll out',
    ],
  },
]

export const TECHNOLOGY_PILLARS = [
  {
    title: 'Modular Agronomic Architecture',
    description:
      'Clean separation between UI workflows and upcoming AI/data services so each module scales independently.',
    icon: 'Cpu',
    badge: 'Architecture',
  },
  {
    title: 'Climate & Soil Context Ready',
    description:
      'Data structures designed to pair crop phenology with weather windows and regional soil profiles.',
    icon: 'CloudSun',
    badge: 'Environmental Context',
  },
  {
    title: 'Multilingual Design System',
    description:
      'UI copy and navigation built to support localized scripts and clear terminology across diverse farming regions.',
    icon: 'MessageSquareText',
    badge: 'Localization',
  },
  {
    title: 'Responsive Edge-Friendly UI',
    description:
      'Lightweight React + Vite frontend engineered for fast loading on smartphones, tablets, and desktop workstations.',
    icon: 'Smartphone',
    badge: 'Performance',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'What is FarmPulse AI?',
    answer:
      'FarmPulse AI is an agriculture technology platform designed to unify crop health guidance, seasonal crop planning, market awareness, multilingual support, student innovation, and agribusiness coordination in one modern interface.',
  },
  {
    question: 'Is the backend or AI diagnosis engine live in this version?',
    answer:
      'This release is Step 2: the frontend landing experience and navigation preview. Login, registration, and live AI/backend APIs are clearly marked as placeholder routes and will be connected in upcoming development steps.',
  },
  {
    question: 'Who is FarmPulse AI built for?',
    answer:
      'The platform is organized around three primary groups: individual farmers and growers managing daily field decisions, agricultural students and researchers building agritech projects, and agribusiness companies coordinating partner networks.',
  },
  {
    question: 'How does the language selector in the navbar work?',
    answer:
      'You can switch between English, Español, हिन्दी, and Français in the top navigation bar to preview localized navigation and hero messaging right in the interface.',
  },
  {
    question: 'Can I use FarmPulse AI on a mobile phone or tablet?',
    answer:
      'Yes. Every section—including the navigation menu, feature cards, audience panels, and FAQ—is built with responsive Tailwind CSS layouts for mobile, tablet, and desktop screens.',
  },
]

