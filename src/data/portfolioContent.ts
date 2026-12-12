export type DisciplineKey = "all" | "ai" | "xr" | "game" | "distributed";

export interface ProjectCaseStudy {
  id: string;
  repo: string;
  title: string;
  subtitle?: string;
  status: string;
  discipline: Exclude<DisciplineKey, "all">;
  layout: "wide" | "compact";
  theme: "invert" | "cobalt" | "ochre" | "paper";
  art: "waveform" | "prism" | "pond" | "mesh";
  url: string;
  ctaLabel: string;
  summary: string;
  tags: string[];
  problem: string;
  architecture: string[];
  outcome: string;
}

export interface ArchiveRepo {
  repo: string;
  description: string;
  language: string;
  url: string;
}

export const DISCIPLINES = [
  {
    index: "01",
    key: "ai" as const,
    title: "AI, ML & Privacy",
    summary: "LSTM biometrics, Federated Learning & Differential Privacy.",
    accent: "cobalt" as const,
    invert: false,
  },
  {
    index: "02",
    key: "xr" as const,
    title: "Full-Stack & 3D WebXR",
    summary: "Spatial web apps, microservices & Docker infrastructure.",
    accent: "ochre" as const,
    invert: false,
  },
  {
    index: "03",
    key: "game" as const,
    title: "Indie Game Dev",
    summary: "Unity 2D/3D simulations & custom HLSL shaders.",
    accent: "crimson" as const,
    invert: true,
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: "ai-biometrics",
    repo: "Projek-Keamanan-Informasi",
    title: "Keystroke Biometrics & Privacy ML",
    status: "Public repository",
    discipline: "ai",
    layout: "wide",
    theme: "invert",
    art: "waveform",
    url: "https://github.com/ValentinusMarvel/Projek-Keamanan-Informasi",
    ctaLabel: "Open repository",
    summary:
      "Deep learning (LSTM) keystroke authentication combining Federated Learning, Differential Privacy, and adversarial privacy defense evaluation.",
    tags: ["Python", "PyTorch", "LSTM", "Federated Learning", "DP"],
    problem:
      "Behavioral biometrics capture sensitive user typing signatures. Centralizing raw keystroke timings exposes users to gradient reconstruction and Membership Inference Attacks (MIA).",
    architecture: [
      "Sequence modeling pipeline built on LSTM networks for continuous keystroke timing verification.",
      "Federated averaging loop keeping raw biometric sequences local to client partitions.",
      "Differential Privacy noise calibration paired with quantitative privacy leakage testing against gradient reconstruction and MIA.",
    ],
    outcome:
      "Demonstrated practical privacy-utility trade-offs across privacy budgets while maintaining robust biometric recognition.",
  },
  {
    id: "anatomy-xr",
    repo: "anatomy-xr",
    title: "Anatomy XR",
    subtitle: "3D Dissection Lab",
    status: "Private case study",
    discipline: "xr",
    layout: "compact",
    theme: "cobalt",
    art: "prism",
    url: "",
    ctaLabel: "Inspect dossier",
    summary:
      "Interactive 3D and WebXR human anatomy exhibition and virtual dissection laboratory engineered for browser-native spatial exploration.",
    tags: ["TypeScript", "WebXR", "Three.js", "Rust", "Docker"],
    problem:
      "Traditional anatomical learning relies on static 2D diagrams or costly physical lab access without real-time layer inspection.",
    architecture: [
      "TypeScript + Three.js / WebXR scene engine supporting spatial inspection, layer isolation, and smooth camera orbit.",
      "High-performance geometry processing hooks written in Rust & Python microservices.",
      "Containerized deployment workflow via Docker for reproducible cross-device demos.",
    ],
    outcome:
      "Delivered an interactive spatial dissection prototype accessible directly inside modern WebXR-capable browsers.",
  },
  {
    id: "shrimpquest",
    repo: "ShrimpQuest",
    title: "ShrimpQuest",
    subtitle: "2D Farming Sim",
    status: "Indie game",
    discipline: "game",
    layout: "compact",
    theme: "ochre",
    art: "pond",
    url: "https://valentinusmarvel.itch.io",
    ctaLabel: "Visit itch.io",
    summary:
      "Mobile 2D shrimp-farming and resource-management simulation crafted in Unity with custom ShaderLab and HLSL water/pond visuals.",
    tags: ["C#", "Unity", "HLSL", "ShaderLab", "2D Sim"],
    problem:
      "Simulating pond water quality, feeding cycles, and lively 2D aquatic feedback on mobile GPUs without sacrificing framerate.",
    architecture: [
      "Modular C# simulation state loops managing pond ecology, growth stages, and economy balance.",
      "Custom HLSL and ShaderLab shaders rendering dynamic pond ripples, caustics, and responsive visual feedback.",
      "Touch-first mobile UI loop tailored for short, satisfying management sessions.",
    ],
    outcome:
      "Built a responsive 2D mobile simulation system blending clean Unity architecture with handcrafted graphics.",
  },
  {
    id: "snake-arena",
    repo: "snake-arena-microservices",
    title: "Snake Arena Microservices",
    status: "Public repository",
    discipline: "distributed",
    layout: "wide",
    theme: "paper",
    art: "mesh",
    url: "https://github.com/ValentinusMarvel/snake-arena-microservices",
    ctaLabel: "Open repository",
    summary:
      "Real-time multiplayer arena architected with polyglot JavaScript and Java microservices orchestrated inside Docker containers.",
    tags: ["JavaScript", "Java", "Docker", "Realtime", "Microservices"],
    problem:
      "Decoupling real-time multiplayer arena state from player services and matchmaking while keeping local development reproducible.",
    architecture: [
      "Polyglot service split uniting JavaScript real-time gameplay endpoints with Java backend domain services.",
      "Dockerized multi-container orchestration enabling isolated testing and one-command local boot.",
      "Clean boundary contracts between arena simulation tick updates and persistent client APIs.",
    ],
    outcome:
      "Verified end-to-end containerized polyglot multiplayer arena with clear service separation.",
  },
];

export const ARCHIVE_REPOS: ArchiveRepo[] = [
  {
    repo: "mindpath",
    description: "Full-stack Laravel Blade MVC web application built for mental health support workflows.",
    language: "PHP / Laravel Blade",
    url: "https://github.com/ValentinusMarvel/mindpath",
  },
  {
    repo: "itch-profile",
    description: "Custom handcrafted CSS & HTML storefront theme powering valentinusmarvel.itch.io.",
    language: "CSS / HTML",
    url: "https://github.com/ValentinusMarvel/itch-profile",
  },
  {
    repo: "ValentinusMarvel",
    description: "Zero-dependency Python Swiss Editorial SVG engine with 4-layer CSS parallax & strict-grid 53x7 snake.",
    language: "Python / SVG / Actions",
    url: "https://github.com/ValentinusMarvel/ValentinusMarvel",
  },
];

export const TECH_STACK = [
  {
    index: "01",
    category: "AI & Privacy ML",
    accent: "crimson",
    items: ["Python", "PyTorch", "Jupyter", "LSTM", "Federated Learning", "Differential Privacy", "Kaggle"],
  },
  {
    index: "02",
    category: "Web & Spatial 3D",
    accent: "cobalt",
    items: ["TypeScript", "JavaScript", "Three.js", "WebXR", "HTML5 & CSS3", "Laravel Blade"],
  },
  {
    index: "03",
    category: "Backend & Infra",
    accent: "ochre",
    items: ["Java", "Go", "PHP / Laravel", "Rust", "Kotlin", "PostgreSQL", "Docker"],
  },
  {
    index: "04",
    category: "Game & Shaders",
    accent: "jade",
    items: ["C#", "Unity", "HLSL", "ShaderLab", "2D/3D Simulation", "itch.io"],
  },
] as const;

export const STICKER_TAGS = [
  { label: "PyTorch", tone: "crimson", rotate: -5, group: "01" },
  { label: "Unity C#", tone: "jade", rotate: 3, group: "04" },
  { label: "WebXR 3D", tone: "cobalt", rotate: -3, group: "02" },
  { label: "Privacy ML", tone: "invert", rotate: 4, group: "01" },
  { label: "HLSL Shaders", tone: "ochre", rotate: -4, group: "04" },
  { label: "TypeScript", tone: "cobalt", rotate: 2, group: "02" },
  { label: "Docker", tone: "paper", rotate: -5, group: "03" },
  { label: "Microservices", tone: "crimson", rotate: 3, group: "03" },
  { label: "Three.js", tone: "invert", rotate: -2, group: "02" },
  { label: "Rust", tone: "ochre", rotate: 5, group: "03" },
] as const;
