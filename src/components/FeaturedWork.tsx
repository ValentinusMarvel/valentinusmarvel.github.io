import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ARCHIVE_REPOS,
  FEATURED_PROJECTS,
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
];

function WideVisualPanel({ art }: { art: "waveform" | "mesh" }) {
  if (art === "waveform") {
    // Mathematically locked data points: every stem terminates exactly at its curve vertex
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

    // Build smooth monotone-like cubic Bezier spline passing exactly through every point
    let curveD = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i += 1) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const midX = (x1 + x2) / 2;
      curveD += ` C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
    }
    const areaD = `${curveD} L ${pts[pts.length - 1][0]} 104 L ${pts[0][0]} 104 Z`;

    return (
      <div className="project-visual-pane" aria-hidden="true">
        <div className="pane-head">
          <span>SIGNAL / DP</span>
          <span>LSTM</span>
        </div>
        <svg viewBox="0 0 200 116" className="pane-svg">
          <defs>
            <linearGradient id="bio-wave-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--crimson)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--crimson)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Clean architectural reference grid */}
          <line x1="6" y1="32" x2="194" y2="32" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 4" />
          <line x1="6" y1="68" x2="194" y2="68" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 4" />
          <line x1="6" y1="104" x2="194" y2="104" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1" />

          {/* Seamless gradient area under curve */}
          <path d={areaD} fill="url(#bio-wave-fill)" />

          {/* Precision stems locked strictly from baseline to curve points */}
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

          {/* Continuous smooth waveform stroke */}
          <path
            d={curveD}
            fill="none"
            stroke="var(--crimson)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Nodes strictly seated on the waveform */}
          {pts.map(([x, y], i) => {
            const isPeak = peaks.has(i);
            if (isPeak) {
              return (
                <g key={`n-${i}`}>
                  <circle cx={x} cy={y} r="4.8" fill="var(--crimson)" fillOpacity="0.22" />
                  <circle cx={x} cy={y} r="2.6" fill="var(--crimson)" />
                </g>
              );
            }
            return <circle key={`n-${i}`} cx={x} cy={y} r="1.7" fill="currentColor" fillOpacity="0.5" />;
          })}
        </svg>
        <div className="pane-foot">
          <span>FL + DP</span>
          <span>MIA EVAL</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual-pane" aria-hidden="true">
      <div className="pane-head">
        <span>TOPOLOGY</span>
        <span>DOCKER</span>
      </div>
      <svg viewBox="0 0 200 116" className="pane-svg">
        {/* 4 dedicated non-overlapping rounded orthogonal routes meeting cleanly at center hub (100, 58) */}
        <path
          d="M 76 30 H 95 Q 100 30 100 35 V 53"
          fill="none"
          stroke="var(--jade)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 124 30 H 105 Q 100 30 100 35 V 53"
          fill="none"
          stroke="var(--jade)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 76 86 H 95 Q 100 86 100 81 V 63"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M 124 86 H 105 Q 100 86 100 81 V 63"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        {/* Central bus hub junction */}
        <circle cx="100" cy="58" r="5" fill="var(--jade)" />
        <circle cx="100" cy="58" r="2" fill="var(--paper)" />

        {/* Clean edge port connectors */}
        <circle cx="76" cy="30" r="2.2" fill="var(--jade)" />
        <circle cx="124" cy="30" r="2.2" fill="var(--jade)" />
        <circle cx="76" cy="86" r="2" fill="currentColor" fillOpacity="0.55" />
        <circle cx="124" cy="86" r="2" fill="currentColor" fillOpacity="0.55" />

        {/* 4 symmetrical architectural service blocks */}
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
      <div className="pane-foot">
        <span>POLYGLOT</span>
        <span>REALTIME</span>
      </div>
    </div>
  );
}

function CompactCornerArt({ art }: { art: "prism" | "pond" }) {
  if (art === "prism") {
    return (
      <svg viewBox="0 0 88 88" className="compact-corner-art" aria-hidden="true">
        {/* 3-tone architectural isometric cube strictly inside safe viewBox [8..80] */}
        {/* Top face */}
        <polygon points="44,8 78,26 44,44 10,26" fill="currentColor" fillOpacity="0.2" />
        {/* Left face */}
        <polygon points="10,26 44,44 44,80 10,62" fill="currentColor" fillOpacity="0.1" />
        {/* Right face */}
        <polygon points="44,44 78,26 78,62 44,80" fill="currentColor" fillOpacity="0.04" />
        {/* Crisp outer & inner architectural edges */}
        <polygon
          points="44,8 78,26 78,62 44,80 10,62 10,26"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.72"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <polyline
          points="10,26 44,44 78,26"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <line x1="44" y1="44" x2="44" y2="80" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1.2" />
        {/* Inner dissection cross-section plane */}
        <polygon
          points="44,18 62,27.5 44,37 26,27.5"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeOpacity="0.88"
          strokeWidth="1"
          strokeDasharray="2.5 2"
          strokeLinejoin="round"
        />
        <circle cx="44" cy="44" r="2.2" fill="currentColor" fillOpacity="0.9" />
      </svg>
    );
  }

  const cells: { r: number; c: number; lvl: number }[] = [];
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      if (c + (3 - r) < 2) continue;
      const lvl = (r === 1 && c === 2) ? 0.72 : (r + c) % 2 === 0 ? 0.38 : 0.16;
      cells.push({ r, c, lvl });
    }
  }
  return (
    <svg viewBox="0 0 80 80" className="compact-corner-art" aria-hidden="true">
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.c * 19 + 4}
          y={cell.r * 19 + 4}
          width="15"
          height="15"
          rx="1.5"
          fill="currentColor"
          fillOpacity={cell.lvl}
        />
      ))}
    </svg>
  );
}

function TiltProjectCard({
  project,
  stars,
  onOpen,
  reducedMotion,
}: {
  project: ProjectCaseStudy;
  stars: number;
  onOpen: () => void;
  reducedMotion: boolean;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isWide = project.layout === "wide";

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
      {!isWide && (project.art === "prism" || project.art === "pond") && (
        <CompactCornerArt art={project.art} />
      )}

      <div className="project-main">
        <div className="project-stack">
          <span className="project-meta">
            {isWide ? `${project.repo} / ${project.status}` : project.status}
          </span>
          <h3 className="project-title">{project.title}</h3>
          {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
          <p className="project-desc">{project.summary}</p>
        </div>

        <div className="project-foot">
          <div className="tag-row">
            {project.tags.slice(0, 4).map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>
          <span className="project-cta">
            <span>{stars > 0 ? `Star ${stars}` : "Details"}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>

      {isWide && (project.art === "waveform" || project.art === "mesh") && (
        <WideVisualPanel art={project.art} />
      )}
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
  const filtered =
    activeFilter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.discipline === activeFilter);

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
                onOpen={() => onOpenProject(p)}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="work-grid-filtered">
          {filtered.map((p) => (
            <TiltProjectCard
              key={p.id}
              project={p}
              stars={repoStars[p.repo] || 0}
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
