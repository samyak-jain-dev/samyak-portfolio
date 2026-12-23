export interface ParticipationItem {
  id: string;
  title: string;
  organization: string;
  category: "Hackathon" | "Open Source";
  role: string;
  summary: string;
  projectBuilt: string;
  href: string;
  isExternal: boolean;
  iconType: "graph" | "heritage" | "sugar" | "opensource";
}

export interface ProjectItem {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl: string;
  ctaLabel?: string;
  badgeLabel?: string;
  screenshotSrc: string;
  screenshotAlt: string;
  tags: string[];
  accentColor: string;
  highlights: string[];
}

export interface SecondaryBuild {
  id: string;
  title: string;
  context: string;
  description: string;
  stack: string[];
}

export interface SkillItem {
  name: string;
  category: "Languages" | "Frontend & 3D" | "Backend & Data" | "AI & LLMs" | "Tools & APIs";
  shortCode: string;
  tier: "core" | "supporting";
  inOrbit?: boolean;
  orbitRow?: 1 | 2;
}

export const PROFILE = {
  name: "Samyak Jain",
  firstName: "Samyak",
  initials: "SJ",
  email: "ritujain8638@gmail.com",
  institution: "Newton School of Technology",
  location: "India",
  taglinePrefix: "A Developer who",
  headlineBefore: "Turns ambitious ideas into",
  headlineHighlight: "live",
  headlineAfter: "products...",
  headlineCaption: "Because code matters most when people can open it, test it, and learn from it.",
  typingRoles: [
    "Full-Stack Developer",
    "AI & LLM Builder",
    "Open-Source Contributor",
    "CS Student at NST",
  ],
  currentLinePrefix: "First-year Computer Science student at",
  currentLineHighlight: "Newton School of Technology",
  bio: "Exploring how technology works from the ground up and shipping full-stack web apps, adaptive AI learning systems, and open-source contributions across Python, JavaScript, Next.js, and Google Gemini.",
  githubAccounts: [
    {
      username: "samyak-jain-dev",
      label: "GitHub Profile",
      url: "https://github.com/samyak-jain-dev",
      focus: "Open-source contributions, AI tooling, live Vercel apps & full-stack builds",
    },
  ],
} as const;

export const PARTICIPATIONS: ParticipationItem[] = [
  {
    id: "rv-hackathon",
    title: "RV University x Viksha x E-Cell x IEEE Hackathon",
    organization: "Team The Mavericks",
    category: "Hackathon",
    role: "Team Member & Builder",
    summary:
      "Built AdaptiveAI, a deterministic NetworkX DAG knowledge-gap engine paired with a FastAPI backend, React dashboard, and grounded RAG Gemini Tutor for Class 11/12 Mathematics.",
    projectBuilt: "AdaptiveAI Learning Engine",
    href: "#more-builds",
    isExternal: false,
    iconType: "graph",
  },
  {
    id: "sih-2026",
    title: "Smart India Hackathon (SIH) 2026",
    organization: "Culture & Heritage Track",
    category: "Hackathon",
    role: "Full-Stack Developer",
    summary:
      "Built PARAMPARA, a 5-stage oral heritage archive with a mobile story recorder, vernacular consent flow, interactive SVG/Leaflet India map, and offline commemorative QR plaques.",
    projectBuilt: "PARAMPARA Cultural Platform",
    href: "#more-builds",
    isExternal: false,
    iconType: "heritage",
  },
  {
    id: "sugar-labs",
    title: "Sugar Labs Open Source",
    organization: "Sugar Labs Community",
    category: "Open Source",
    role: "Open-Source Contributor",
    summary:
      "Contributing code and improvements to Sugar Labs educational open-source software, including Music Blocks and student-accessible web tooling.",
    projectBuilt: "Music Blocks & Education Tools",
    href: "https://github.com/samyak-jain-dev",
    isExternal: true,
    iconType: "sugar",
  },
  {
    id: "apache-opensuse",
    title: "Apache IoTDB, openSUSE OBS & AI For Beginners",
    organization: "Global Open-Source Ecosystem",
    category: "Open Source",
    role: "Contributor & Explorer",
    summary:
      "Active open-source contributions and technical work across Apache IoTDB, openSUSE Open Build Service, and Microsoft's AI For Beginners curriculum.",
    projectBuilt: "OSS Contributions & AI Study",
    href: "https://github.com/samyak-jain-dev",
    isExternal: true,
    iconType: "opensource",
  },
];

export const SKILLS: SkillItem[] = [
  // Core Stack (2 daily production languages)
  { name: "Python", category: "Languages", shortCode: "Py", tier: "core", inOrbit: true, orbitRow: 1 },
  { name: "JavaScript", category: "Languages", shortCode: "JS", tier: "core", inOrbit: true, orbitRow: 1 },

  // Supporting & Explored Tools (33 verified across projects)
  { name: "Next.js 15", category: "Frontend & 3D", shortCode: "Nx", tier: "supporting", inOrbit: true, orbitRow: 1 },
  { name: "React 19", category: "Frontend & 3D", shortCode: "Re", tier: "supporting", inOrbit: true, orbitRow: 1 },
  { name: "Tailwind CSS", category: "Frontend & 3D", shortCode: "Tw", tier: "supporting", inOrbit: true, orbitRow: 1 },
  { name: "Google Gemini AI", category: "AI & LLMs", shortCode: "AI", tier: "supporting", inOrbit: true, orbitRow: 1 },
  { name: "FastAPI", category: "Backend & Data", shortCode: "FA", tier: "supporting", inOrbit: true, orbitRow: 2 },
  { name: "PostgreSQL", category: "Backend & Data", shortCode: "PG", tier: "supporting", inOrbit: true, orbitRow: 2 },
  { name: "Git & GitHub", category: "Tools & APIs", shortCode: "Gh", tier: "supporting", inOrbit: true, orbitRow: 2 },
  { name: "Prisma ORM", category: "Backend & Data", shortCode: "Pr", tier: "supporting", inOrbit: true, orbitRow: 2 },
  { name: "Three.js", category: "Frontend & 3D", shortCode: "3D", tier: "supporting", inOrbit: true, orbitRow: 2 },
  { name: "Docker", category: "Tools & APIs", shortCode: "Dk", tier: "supporting", inOrbit: true, orbitRow: 2 },

  { name: "Vite", category: "Frontend & 3D", shortCode: "Vt", tier: "supporting" },
  { name: "Framer Motion", category: "Frontend & 3D", shortCode: "FM", tier: "supporting" },
  { name: "GSAP", category: "Frontend & 3D", shortCode: "GS", tier: "supporting" },
  { name: "Radix UI", category: "Frontend & 3D", shortCode: "Rx", tier: "supporting" },
  { name: "Recharts", category: "Frontend & 3D", shortCode: "Rc", tier: "supporting" },
  { name: "KaTeX Math", category: "Frontend & 3D", shortCode: "Kx", tier: "supporting" },
  { name: "Leaflet Maps", category: "Frontend & 3D", shortCode: "Lf", tier: "supporting" },

  { name: "Node.js", category: "Backend & Data", shortCode: "Nd", tier: "supporting" },
  { name: "PGlite", category: "Backend & Data", shortCode: "Pl", tier: "supporting" },
  { name: "SQLAlchemy", category: "Backend & Data", shortCode: "SA", tier: "supporting" },
  { name: "Supabase", category: "Backend & Data", shortCode: "Sb", tier: "supporting" },
  { name: "Zustand", category: "Backend & Data", shortCode: "Zs", tier: "supporting" },
  { name: "Zod & Pydantic", category: "Backend & Data", shortCode: "Zd", tier: "supporting" },

  { name: "RAG Pipelines", category: "AI & LLMs", shortCode: "RG", tier: "supporting" },
  { name: "LLM Embeddings", category: "AI & LLMs", shortCode: "Em", tier: "supporting" },
  { name: "NetworkX DAGs", category: "AI & LLMs", shortCode: "NX", tier: "supporting" },
  { name: "Multi-Model Failover", category: "AI & LLMs", shortCode: "MF", tier: "supporting" },
  { name: "Prompt Engineering", category: "AI & LLMs", shortCode: "PE", tier: "supporting" },

  { name: "Vercel", category: "Tools & APIs", shortCode: "Vc", tier: "supporting" },
  { name: "WebRTC", category: "Tools & APIs", shortCode: "RT", tier: "supporting" },
  { name: "Web Audio API", category: "Tools & APIs", shortCode: "WA", tier: "supporting" },
  { name: "Pytest", category: "Tools & APIs", shortCode: "Pt", tier: "supporting" },
  { name: "REST APIs", category: "Tools & APIs", shortCode: "AP", tier: "supporting" },
];

export const SKILL_CATEGORIES = [
  "All",
  "Languages",
  "Frontend & 3D",
  "Backend & Data",
  "AI & LLMs",
  "Tools & APIs",
] as const;

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "clear-air-window",
    eyebrow: "Featured AWS Serverless Project",
    title: "Clear Air Window",
    subtitle: "Campus Cricket Winter Smog Decision Dashboard",
    description:
      "A full-stack air-quality decision dashboard for Delhi NCR campus cricket during winter smog, combining official Indian CPCB NAQI 6-band classification, interactive campus and NCR AQI heatmaps, 24 to 48 hour Ridge autoregressive ML forecasting, threshold and spike alerts, and an AI Captain's Briefing on AWS Lambda, DynamoDB, EventBridge, and Amplify.",
    liveUrl: "https://github.com/samyak-jain-dev/clear-air-window",
    ctaLabel: "View on GitHub",
    badgeLabel: "GitHub",
    screenshotSrc: "/projects/clear-air-window.jpg",
    screenshotAlt: "Clear Air Window dashboard showing Indian CPCB NAQI bands, Delhi NCR heatmap, and 24-48h ML forecast",
    tags: ["AWS Lambda", "DynamoDB", "EventBridge", "Amplify", "ML Forecast", "Gemini AI", "Open-Meteo", "WAQI"],
    accentColor: "#38bdf8",
    highlights: ["Indian CPCB NAQI (6 Bands)", "24-48h ML Forecast", "AWS Serverless"],
  },
  {
    id: "skillgap-ai",
    eyebrow: "Featured Live Website",
    title: "SkillGapAI",
    subtitle: "AI Skill Gap Analyzer, ATS & Resume Studio",
    description:
      "A full-stack career intelligence platform with a 4-milestone AI pipeline, PDF/DOCX resume ingestion, enterprise ATS benchmark radar, 4-template resume studio, Student Workstation, and HR Command Center backed by PostgreSQL, Prisma, and Google Gemini.",
    liveUrl: "https://skill-gap-analyzer-eight-ashen.vercel.app",
    screenshotSrc: "/projects/skillgap.jpg",
    screenshotAlt: "SkillGapAI live website interface showing ATS Match and Career Intelligence Suite",
    tags: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL", "Gemini AI", "Recharts"],
    accentColor: "#c07eff",
    highlights: ["4-Milestone AI Pipeline", "ATS Benchmark Radar", "Live on Vercel"],
  },
  {
    id: "llm-pipeline-explorer",
    eyebrow: "Featured Live Website",
    title: "LLM Pipeline Explorer",
    subtitle: "Interactive Visual Teaching Lab for Large Language Models",
    description:
      "A focused, interactive teaching web application built to help learners visualize how Large Language Models move from raw input text through tokenization, embeddings, attention layers, and token generation.",
    liveUrl: "https://llm-pipeline-explorer-eta-five.vercel.app",
    screenshotSrc: "/projects/llm.jpg",
    screenshotAlt: "LLM Pipeline Explorer live interface showing interactive prompt input and 6 pipeline stages",
    tags: ["JavaScript", "HTML5", "CSS3", "LLMs", "Interactive Teaching"],
    accentColor: "#60a5fa",
    highlights: ["Step-by-Step Pipeline", "Zero-Friction Learning", "Live on Vercel"],
  },
  {
    id: "food-with-health",
    eyebrow: "Featured Live Website",
    title: "Food with Health",
    subtitle: "Mindful Nutrition & Everyday Wellness Web App",
    description:
      "A clean web application exploring healthy food habits, clear nutritional guidance, and approachable everyday wellness tracking deployed live on Vercel.",
    liveUrl: "https://new-beginning-wheat.vercel.app",
    screenshotSrc: "/projects/health.jpg",
    screenshotAlt: "Food with Health live web app landing page featuring menu and nutrition hero",
    tags: ["JavaScript", "HTML5", "CSS3", "Vercel"],
    accentColor: "#34d399",
    highlights: ["Wellness Guidance", "Clean Web UI", "Live on Vercel"],
  },
];

export const SECONDARY_BUILDS: SecondaryBuild[] = [
  {
    id: "project-adaptive-ai",
    title: "AdaptiveAI",
    context: "RV University x Viksha x E-Cell x IEEE Hackathon",
    description:
      "Deterministic NetworkX backward DAG traversal engine separating root-cause knowledge gaps from inherited gaps, paired with FastAPI, React, pgvector, Docker, and a grounded NCERT RAG Gemini tutor.",
    stack: ["Python", "FastAPI", "NetworkX", "React", "Docker", "Gemini Flash"],
  },
  {
    id: "project-parampara",
    title: "PARAMPARA",
    context: "Smart India Hackathon (SIH) 2026",
    description:
      "Five-stage grassroots oral heritage platform with WebRTC/Web Audio recording, vernacular elder consent, interactive India ecozone story map, and zero-dependency offline QR plaques.",
    stack: ["React", "Vite", "Tailwind CSS", "Leaflet", "WebRTC", "QRCode"],
  },
  {
    id: "project-digital-detective",
    title: "Digital Detective",
    context: "Python Systems Utility",
    description:
      "A Python command-line utility built to explore local computer environments and produce concise, readable system diagnostic reports.",
    stack: ["Python", "CLI", "System Diagnostics"],
  },
];
