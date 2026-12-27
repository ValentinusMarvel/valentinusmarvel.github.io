export type DisciplineKey = "all" | "ai" | "xr" | "game" | "distributed" | "systems";

export interface FlagshipLink {
  name: string;
  lang: string;
  catalogUrl: string;
  repoUrl: string;
}

export interface ProjectCaseStudy {
  id: string;
  repo: string;
  title: string;
  subtitle?: string;
  status: string;
  discipline: Exclude<DisciplineKey, "all">;
  layout: "wide" | "compact";
  theme: "invert" | "cobalt" | "ochre" | "paper";
  art: "waveform" | "prism" | "pond" | "mesh" | "systems";
  url: string;
  ctaLabel: string;
  ctaBadge?: string;
  secondaryUrl?: string;
  secondaryCtaLabel?: string;
  flagships?: FlagshipLink[];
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
    tags: ["Python", "PyTorch", "LSTM", "Fed. Learning", "DP"],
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

export const TINKERVERSE_ORG: ProjectCaseStudy = {
  id: "tinkerverse",
  repo: "tinkerverse-dev",
  title: "TinkerVerse",
  subtitle: "40 standalone systems / 9 languages / 0 alerts",
  status: "Public organization",
  discipline: "systems",
  layout: "wide",
  theme: "paper",
  art: "systems",
  url: "https://tinkerverse-dev.github.io/",
  ctaLabel: "Open Catalog",
  ctaBadge: "Catalog",
  secondaryUrl: "https://github.com/tinkerverse-dev",
  secondaryCtaLabel: "GitHub Org",
  summary:
    "Public systems engineering organization housing 40 standalone projects across 9 languages, verified with SHA-pinned Linux CI, CodeQL analysis, MIT licensing, and SLSA provenance.",
  tags: ["x86 OS", "Go Docker", "C11 TCP/IP", "Rust Browser", "RISC-V", "NumPy LLM"],
  problem:
    "Modern software engineering often treats operating systems, container runtimes, network stacks, browser engines, and CPUs as opaque abstractions.",
  architecture: [
    "42 public repositories spanning 6 core domains: OS & Hardware, Storage & Consensus, Systems & Net, Compilers & Web, Graphics & Games, and ML & Spatial.",
    "9 language groups from x86 ASM + C11 and Verilog-2001 to Rust, Go 1.24, C++20, Java 21 LTS, JavaScript ESM, and Python 3.11+.",
    "42/42 SHA-pinned Linux CI pipelines green, zero open Secret Scanning / Dependabot / CodeQL alerts, SSH-signed commits, and 6/6 flagships with SLSA Build Provenance Attestation.",
  ],
  outcome:
    "Published 40/40 versioned releases (v1.0.0 plus v1.0.1 security patches on go-docker, go-bittorrent, and js-minipack) alongside a searchable catalog at tinkerverse-dev.github.io.",
  flagships: [
    {
      name: "x86-os-kernel",
      lang: "x86 ASM + C11",
      catalogUrl: "https://tinkerverse-dev.github.io/?repo=x86-os-kernel",
      repoUrl: "https://github.com/tinkerverse-dev/x86-os-kernel",
    },
    {
      name: "go-docker",
      lang: "Go 1.24",
      catalogUrl: "https://tinkerverse-dev.github.io/?repo=go-docker",
      repoUrl: "https://github.com/tinkerverse-dev/go-docker",
    },
    {
      name: "c-tcp-ip-stack",
      lang: "C11",
      catalogUrl: "https://tinkerverse-dev.github.io/?repo=c-tcp-ip-stack",
      repoUrl: "https://github.com/tinkerverse-dev/c-tcp-ip-stack",
    },
    {
      name: "rs-browser-engine",
      lang: "Rust",
      catalogUrl: "https://tinkerverse-dev.github.io/?repo=rs-browser-engine",
      repoUrl: "https://github.com/tinkerverse-dev/rs-browser-engine",
    },
    {
      name: "verilog-riscv-cpu",
      lang: "Verilog-2001",
      catalogUrl: "https://tinkerverse-dev.github.io/?repo=verilog-riscv-cpu",
      repoUrl: "https://github.com/tinkerverse-dev/verilog-riscv-cpu",
    },
    {
      name: "py-mini-llm",
      lang: "Python 3.11+",
      catalogUrl: "https://tinkerverse-dev.github.io/?repo=py-mini-llm",
      repoUrl: "https://github.com/tinkerverse-dev/py-mini-llm",
    },
  ],
};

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
    description: "Automated GitHub profile generator built with Python SVG pipelines and GitHub Actions.",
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
    items: ["C / C++", "Go", "Rust", "Java", "Verilog", "PHP", "Kotlin", "PostgreSQL", "Docker"],
  },
  {
    index: "04",
    category: "Game & Shaders",
    accent: "jade",
    items: ["C#", "Unity", "HLSL", "ShaderLab", "2D/3D Simulation", "itch.io"],
  },
] as const;

export const STICKER_TAGS = [
  { label: "PyTorch", tone: "crimson", rotate: -4, group: "01" },
  { label: "Rust", tone: "ochre", rotate: 4, group: "03" },
  { label: "Unity C#", tone: "jade", rotate: -2, group: "04" },
  { label: "WebXR 3D", tone: "cobalt", rotate: 3, group: "02" },
  { label: "C / C++", tone: "invert", rotate: 3, group: "03" },
  { label: "Privacy ML", tone: "crimson", rotate: -3, group: "01" },
  { label: "HLSL Shaders", tone: "ochre", rotate: 4, group: "04" },
  { label: "Go", tone: "cobalt", rotate: -5, group: "03" },
  { label: "TypeScript", tone: "paper", rotate: 2, group: "02" },
  { label: "Docker", tone: "invert", rotate: -4, group: "03" },
  { label: "Verilog", tone: "jade", rotate: 3, group: "03" },
  { label: "Three.js", tone: "cobalt", rotate: -2, group: "02" },
] as const;
