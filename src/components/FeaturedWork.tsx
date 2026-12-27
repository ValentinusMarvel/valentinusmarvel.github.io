import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_REPOS,
  FEATURED_PROJECTS,
  TINKERVERSE_ORG,
  type DisciplineKey,
  type ProjectCaseStudy,
} from "../data/portfolioContent";

interface FeaturedWorkProps {
  activeFilter: DisciplineKey;
  onChangeFilter: (next: DisciplineKey) => void;
  onOpenProject: (project: ProjectCaseStudy) => void;
  repoStars: Record<string, number>;
}

const FILTERS: { key: DisciplineKey; label: string }[] = [
  { key: "all", label: "All projects" },
  { key: "ai", label: "AI & Privacy" },
  { key: "xr", label: "3D & WebXR" },
  { key: "game", label: "Game Dev" },
  { key: "distributed", label: "Distributed" },
  { key: "systems", label: "Systems" },
];

function BiometricWaveformSvg() {
  const pts: [number, number][] = [
    [10, 88],
    [28, 72],
    [46, 78],
    [64, 44],
    [82, 64],
    [100, 28],
    [118, 56],
    [136, 74],
    [154, 46],
    [172, 68],
    [190, 84],
  ];
  const peaks = new Set([3, 5, 8]);

  let curveD = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const midX = (x1 + x2) / 2;
    curveD += ` C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  }
  const areaD = `${curveD} L ${pts[pts.length - 1][0]} 104 L ${pts[0][0]} 104 Z`;

  return (
    <svg viewBox="0 0 200 116" className="pane-svg">
      <defs>
        <linearGradient id="bio-wave-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--crimson)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--crimson)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="6" y1="32" x2="194" y2="32" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 4" />
      <line x1="6" y1="68" x2="194" y2="68" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 4" />
      <line x1="6" y1="104" x2="194" y2="104" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />
      <path d={areaD} fill="url(#bio-wave-fill)" />
      {pts.map(([x, y], i) => {
        const isPeak = peaks.has(i);
        return (
          <line
            key={i}
            x1={x}
            y1={104}
            x2={x}
            y2={y}
            stroke={isPeak ? "var(--crimson)" : "currentColor"}
            strokeOpacity={isPeak ? 0.65 : 0.22}
            strokeWidth={isPeak ? 1.8 : 1.2}
          />
        );
      })}
      <path d={curveD} fill="none" stroke="var(--crimson)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map(([x, y], i) =>
        peaks.has(i) ? (
          <g key={`n-${i}`}>
            <circle cx={x} cy={y} r="4.8" fill="var(--crimson)" fillOpacity="0.22" />
            <circle cx={x} cy={y} r="2.6" fill="var(--crimson)" />
          </g>
        ) : (
          <circle key={`n-${i}`} cx={x} cy={y} r="1.7" fill="currentColor" fillOpacity="0.5" />
        )
      )}
    </svg>
  );
}

function TopologyBusSvg() {
  return (
    <svg viewBox="0 0 200 116" className="pane-svg">
      <path d="M 76 30 H 95 Q 100 30 100 35 V 53" fill="none" stroke="var(--jade)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 124 30 H 105 Q 100 30 100 35 V 53" fill="none" stroke="var(--jade)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 76 86 H 95 Q 100 86 100 81 V 63" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 124 86 H 105 Q 100 86 100 81 V 63" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="100" cy="58" r="5" fill="var(--jade)" />
      <circle cx="100" cy="58" r="2" fill="var(--paper)" />
      <circle cx="76" cy="30" r="2.2" fill="var(--jade)" />
      <circle cx="124" cy="30" r="2.2" fill="var(--jade)" />
      <circle cx="76" cy="86" r="2" fill="currentColor" fillOpacity="0.55" />
      <circle cx="124" cy="86" r="2" fill="currentColor" fillOpacity="0.55" />
      <rect x="10" y="17" width="66" height="26" rx="1.5" fill="var(--jade)" />
      <text x="43" y="33.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--jade-fg)" fontFamily="var(--font-mono)">
        WS GATE
      </text>
      <rect x="124" y="17" width="66" height="26" rx="1.5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.2" />
      <text x="157" y="33.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="currentColor" fontFamily="var(--font-mono)">
        ARENA JS
      </text>
      <rect x="10" y="73" width="66" height="26" rx="1.5" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.2" />
      <text x="43" y="89.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="currentColor" fontFamily="var(--font-mono)">
        JAVA SVC
      </text>
      <rect x="124" y="73" width="66" height="26" rx="1.5" fill="none" stroke="var(--jade)" strokeWidth="1.4" />
      <text x="157" y="89.5" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--jade)" fontFamily="var(--font-mono)">
        STATE
      </text>
    </svg>
  );
}

function SpatialDissectionSvg({ wide = false }: { wide?: boolean }) {
  return (
    <svg viewBox={wide ? "0 0 200 136" : "0 0 132 138"} className={wide ? "pane-svg" : "compact-art-svg"}>
      <g transform={wide ? "translate(34, 4)" : "translate(2, 4)"}>
        {/* Subtle concentric spatial scan arc & coordinate crosshair */}
        <ellipse
          cx="64"
          cy="108"
          rx="48"
          ry="14"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line x1="64" y1="8" x2="64" y2="118" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="2 3" />

        {/* Outer exploded architectural wireframe volume */}
        <polygon points="64,14 106,36 106,86 64,108 22,86 22,36" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.52" strokeWidth="1.2" strokeLinejoin="round" />
        <polyline points="22,36 64,58 106,36" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />

        {/* Exploded Slice 3 (Lower axial plane) */}
        <polygon points="64,70 94,85 64,100 34,85" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.1" strokeLinejoin="round" />

        {/* Exploded Slice 2 (Middle active dissection layer) */}
        <polygon points="64,46 96,62 64,78 32,62" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeOpacity="0.92" strokeWidth="1.35" strokeLinejoin="round" />
        <polygon points="64,53 79,61 64,69 49,61" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeOpacity="0.9" strokeWidth="0.95" strokeDasharray="2 2" />

        {/* Exploded Slice 1 (Upper cap slice) */}
        <polygon points="64,22 92,36 64,50 36,36" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.15" strokeLinejoin="round" />

        {/* Axis node markers & crisp layer callouts */}
        <circle cx="64" cy="36" r="2.2" fill="currentColor" />
        <circle cx="64" cy="62" r="2.8" fill="currentColor" />
        <circle cx="64" cy="85" r="2.2" fill="currentColor" />

        <line x1="96" y1="62" x2="112" y2="62" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" />
        <text x="115" y="65" fontSize="8" fontWeight="700" fill="currentColor" fillOpacity="0.88" fontFamily="var(--font-mono)">
          L2
        </text>
        <line x1="92" y1="36" x2="112" y2="36" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
        <text x="115" y="39" fontSize="8" fontWeight="600" fill="currentColor" fillOpacity="0.68" fontFamily="var(--font-mono)">
          L1
        </text>
      </g>
    </svg>
  );
}

function PondSimulationSvg({ wide = false }: { wide?: boolean }) {
  // 5x4 pond basin grid with depth shading, HLSL ripple curves, and mini sim gauges
  const depthMap = [
    [0.12, 0.22, 0.34, 0.26, 0.14],
    [0.2, 0.42, 0.62, 0.48, 0.22],
    [0.18, 0.38, 0.56, 0.68, 0.3],
    [0.12, 0.24, 0.32, 0.26, 0.14],
  ];

  return (
    <svg viewBox={wide ? "0 0 200 122" : "0 0 126 138"} className={wide ? "pane-svg" : "compact-art-svg"}>
      <g transform={wide ? "translate(39, 4)" : "translate(2, 4)"}>
        {/* Pond basin frame */}
        <rect x="4" y="6" width="114" height="88" rx="2" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.2" />

        {/* Depth tile grid */}
        {depthMap.map((row, r) =>
          row.map((op, c) => (
            <rect
              key={`${r}-${c}`}
              x={10 + c * 21}
              y={12 + r * 19.5}
              width="17.5"
              height="16"
              rx="1.5"
              fill="currentColor"
              fillOpacity={op}
            />
          ))
        )}

        {/* HLSL shader water ripple paths */}
        <path
          d="M 14 42 Q 36 35, 58 42 T 108 42"
          fill="none"
          stroke="var(--ochre)"
          strokeOpacity="0.88"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 18 66 Q 42 59, 66 66 T 106 66"
          fill="none"
          stroke="var(--ochre)"
          strokeOpacity="0.72"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Stylized shrimp/unit markers inside active pond tiles */}
        <circle cx="60" cy="40" r="3.4" fill="var(--ochre)" />
        <circle cx="81" cy="60" r="3" fill="var(--ochre)" />
        <circle cx="38" cy="59" r="2.2" fill="var(--ochre)" fillOpacity="0.85" />

        {/* Bottom mini resource gauges (O2 & LV) */}
        <text x="6" y="108" fontSize="8" fontWeight="700" fill="currentColor" fillOpacity="0.75" fontFamily="var(--font-mono)">
          O2
        </text>
        <rect x="24" y="102" width="44" height="5.5" rx="1" fill="currentColor" fillOpacity="0.16" />
        <rect x="24" y="102" width="35" height="5.5" rx="1" fill="currentColor" fillOpacity="0.78" />

        <text x="76" y="108" fontSize="8" fontWeight="700" fill="currentColor" fillOpacity="0.75" fontFamily="var(--font-mono)">
          LV
        </text>
        <rect x="94" y="102" width="24" height="5.5" rx="1" fill="currentColor" fillOpacity="0.16" />
        <rect x="94" y="102" width="17" height="5.5" rx="1" fill="currentColor" fillOpacity="0.78" />

        {!wide && (
          <text x="6" y="124" fontSize="7.8" fontWeight="600" fill="currentColor" fillOpacity="0.64" fontFamily="var(--font-mono)">
            POND SIM / HLSL
          </text>
        )}
      </g>
    </svg>
  );
}

const SYSTEM_DOMAINS = [
  { label: "OS & Hardware", color: "var(--crimson)" },
  { label: "Storage & Consensus", color: "var(--cobalt)" },
  { label: "Systems & Net", color: "var(--ochre)" },
  { label: "Compilers & Web", color: "var(--jade)" },
  { label: "Graphics & Games", color: "var(--cobalt)" },
  { label: "ML & Spatial", color: "var(--crimson)" },
];

function SystemsMatrixSvg() {
  return (
    <svg viewBox="0 0 280 124" className="pane-svg">
      {SYSTEM_DOMAINS.map((dom, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = col * 144;
        const y = 6 + row * 40;
        return (
          <g key={dom.label}>
            <rect
              x={x + 0.5}
              y={y + 0.5}
              width="135"
              height="32"
              rx="1"
              fill="var(--paper)"
              stroke="var(--rule-soft)"
              strokeWidth="1"
            />
            <rect x={x + 9} y={y + 13} width="6" height="6" fill={dom.color} />
            <text
              x={x + 21}
              y={y + 19.5}
              fill="var(--ink)"
              fontFamily="var(--font-mono)"
              fontSize="8.6"
              fontWeight="600"
            >
              {dom.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function WideVisualPanel({ art }: { art: ProjectCaseStudy["art"] }) {
  const meta: Record<ProjectCaseStudy["art"], [string, string, string, string]> = {
    waveform: ["SIGNAL / DP", "LSTM", "FL + DP", "MIA EVAL"],
    mesh: ["TOPOLOGY", "DOCKER", "POLYGLOT", "REALTIME"],
    prism: ["SPATIAL / XR", "3D LAB", "THREE.JS", "RUST"],
    pond: ["POND / HLSL", "2D SIM", "UNITY C#", "SHADERS"],
    systems: ["SYSTEMS MATRIX", "40 PROJECTS", "9 LANGUAGES", "CI + SLSA"],
  };
  const [tl, tr, bl, br] = meta[art];

  return (
    <div className="project-visual-pane" aria-hidden="true">
      <div className="pane-head">
        <span>{tl}</span>
        <span>{tr}</span>
      </div>
      {art === "waveform" && <BiometricWaveformSvg />}
      {art === "mesh" && <TopologyBusSvg />}
      {art === "prism" && <SpatialDissectionSvg wide />}
      {art === "pond" && <PondSimulationSvg wide />}
      {art === "systems" && <SystemsMatrixSvg />}
      <div className="pane-foot">
        <span>{bl}</span>
        <span>{br}</span>
      </div>
    </div>
  );
}

function TiltProjectCard({
  project,
  stars,
  forceWide,
  showHighlights,
  onOpen,
  reducedMotion,
}: {
  project: ProjectCaseStudy;
  stars: number;
  forceWide: boolean;
  showHighlights?: boolean;
  onOpen: () => void;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isWide = forceWide || project.layout === "wide";

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  return (
    <motion.button
      type="button"
      className={`project-card theme-${project.theme}${isWide ? " is-wide" : " is-compact"}`}
      onClick={onOpen}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ transformPerspective: 900 }}
    >
      <div className="project-main">
        {isWide ? (
          <div className="project-stack">
            <span className="project-meta">
              {project.repo} / {project.status}
            </span>
            <h3 className="project-title">{project.title}</h3>
            {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
            <p className="project-desc">{project.summary}</p>
            {showHighlights && (
              <ul className="expanded-highlights">
                {project.architecture.slice(0, 2).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="compact-split">
            <div className="project-stack">
              <span className="project-meta">{project.status}</span>
              <h3 className="project-title">{project.title}</h3>
              {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
              <p className="project-desc">{project.summary}</p>
            </div>
            <div className="compact-art-box" aria-hidden="true">
              {project.art === "prism" && <SpatialDissectionSvg />}
              {project.art === "pond" && <PondSimulationSvg />}
            </div>
          </div>
        )}

        <div className="project-foot">
          <div className="tag-row">
            {project.tags.slice(0, project.id === "tinkerverse" ? 6 : 4).map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>
          <span className="project-cta">
            <span>{stars > 0 ? `Star ${stars}` : project.ctaBadge || "Details"}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>

      {isWide && <WideVisualPanel art={project.art} />}
    </motion.button>
  );
}

export function FeaturedWork({
  activeFilter,
  onChangeFilter,
  onOpenProject,
  repoStars,
}: FeaturedWorkProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const allProjects = [...FEATURED_PROJECTS, TINKERVERSE_ORG];
  const filtered =
    activeFilter === "all"
      ? allProjects
      : allProjects.filter((p) => p.discipline === activeFilter);

  return (
    <section id="work" className="shell section-block">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-swatch" aria-hidden="true" />
          <span className="section-index">01</span>
          <h2 className="section-title">Selected Work</h2>
        </div>
        <span className="section-note">Public &amp; private projects</span>
      </div>

      <div className="filter-bar" role="tablist" aria-label="Filter projects by discipline">
        {FILTERS.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`filter-pill${isActive ? " active" : ""}`}
              onClick={() => onChangeFilter(f.key)}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-bg"
                  className="filter-bg"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              <span className="filter-text">{f.label}</span>
            </button>
          );
        })}
      </div>

      {activeFilter === "all" ? (
        <div className="work-rows">
          <div className="work-row-a">
            {FEATURED_PROJECTS.slice(0, 2).map((p) => (
              <TiltProjectCard
                key={p.id}
                project={p}
                stars={repoStars[p.repo] || 0}
                forceWide={false}
                onOpen={() => onOpenProject(p)}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
          <div className="work-row-b">
            {FEATURED_PROJECTS.slice(2, 4).map((p) => (
              <TiltProjectCard
                key={p.id}
                project={p}
                stars={repoStars[p.repo] || 0}
                forceWide={false}
                onOpen={() => onOpenProject(p)}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
          <TiltProjectCard
            project={TINKERVERSE_ORG}
            stars={0}
            forceWide={true}
            showHighlights={false}
            onOpen={() => onOpenProject(TINKERVERSE_ORG)}
            reducedMotion={reducedMotion}
          />
        </div>
      ) : (
        <div className="work-rows">
          {filtered.map((p) => (
            <TiltProjectCard
              key={p.id}
              project={p}
              stars={repoStars[p.repo] || 0}
              forceWide={true}
              showHighlights={true}
              onOpen={() => onOpenProject(p)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      )}

      <div className="archive-strip" aria-label="Additional public repositories">
        {ARCHIVE_REPOS.map((item) => (
          <a
            key={item.repo}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="archive-row"
          >
            <span className="archive-name">{item.repo}</span>
            <span className="archive-desc">{item.description}</span>
            <span className="archive-lang">{item.language}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
