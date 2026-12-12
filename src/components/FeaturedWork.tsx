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
    const bars = [24, 46, 32, 68, 42, 84, 52, 30, 62, 38, 50, 26];
    return (
      <div className="project-visual-pane" aria-hidden="true">
        <div className="pane-head">
          <span>SIGNAL / DP</span>
          <span>LSTM</span>
        </div>
        <svg viewBox="0 0 200 120" className="pane-svg">
          <line x1="0" y1="30" x2="200" y2="30" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 4" />
          <line x1="0" y1="68" x2="200" y2="68" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 4" />
          <line x1="0" y1="106" x2="200" y2="106" stroke="currentColor" strokeOpacity="0.35" />
          {bars.map((h, i) => {
            const hi = i === 3 || i === 5 || i === 8;
            return (
              <rect
                key={i}
                x={8 + i * 15.8}
                y={106 - h}
                width="9.5"
                height={h}
                fill={hi ? "var(--crimson)" : "currentColor"}
                fillOpacity={hi ? 1 : 0.32}
              />
            );
          })}
          <path
            d="M 8 86 Q 54 34, 92 22 T 192 78"
            fill="none"
            stroke="var(--crimson)"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />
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
      <svg viewBox="0 0 200 120" className="pane-svg">
        {/* Orthogonal architectural service bus strictly between box edges */}
        <path
          d="M 78 33 H 100 V 89 H 78 M 100 89 H 122"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        <line
          x1="78"
          y1="33"
          x2="122"
          y2="33"
          stroke="var(--jade)"
          strokeWidth="1.6"
          strokeDasharray="3 3"
        />

        <rect x="14" y="20" width="64" height="26" fill="var(--jade)" />
        <text x="46" y="37" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--jade-fg)" fontFamily="var(--font-mono)">
          WS GATE
        </text>

        <rect x="122" y="20" width="64" height="26" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.2" />
        <text x="154" y="37" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor" fontFamily="var(--font-mono)">
          ARENA JS
        </text>

        <rect x="14" y="76" width="64" height="26" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.2" />
        <text x="46" y="93" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor" fontFamily="var(--font-mono)">
          JAVA SVC
        </text>

        <rect x="122" y="76" width="64" height="26" fill="none" stroke="var(--jade)" strokeWidth="1.5" />
        <text x="154" y="93" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--jade)" fontFamily="var(--font-mono)">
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
      <svg viewBox="0 0 140 140" className="compact-corner-art" aria-hidden="true">
        <polygon
          points="84,8 134,36 134,94 84,122 34,94 34,36"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.3"
        />
        <polyline points="34,36 84,65 134,36" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="84" y1="65" x2="84" y2="122" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <polygon
          points="84,26 114,44 84,62 54,44"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeOpacity="0.65"
          strokeDasharray="3 2"
        />
      </svg>
    );
  }

  const cells: { r: number; c: number; lvl: number }[] = [];
  for (let r = 0; r < 5; r += 1) {
    for (let c = 0; c < 5; c += 1) {
      if (c + (4 - r) < 3) continue;
      const lvl = (r + c) % 3 === 0 ? 0.45 : (r === 1 && c === 3) ? 0.72 : 0.14;
      cells.push({ r, c, lvl });
    }
  }
  return (
    <svg viewBox="0 0 110 110" className="compact-corner-art" aria-hidden="true">
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.c * 21 + 4}
          y={cell.r * 21 + 4}
          width="17"
          height="17"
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
