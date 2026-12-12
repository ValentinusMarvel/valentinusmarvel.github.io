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

function ProjectArt({ art }: { art: ProjectCaseStudy["art"] }) {
  if (art === "waveform") {
    const bars = [14, 28, 20, 44, 26, 52, 32, 18, 40, 24];
    return (
      <svg width="118" height="72" viewBox="0 0 118 72" className="project-art" aria-hidden="true">
        <rect x="1" y="1" width="116" height="70" fill="none" stroke="currentColor" strokeOpacity="0.3" />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={8 + i * 10.2}
            y={62 - h}
            width="6"
            height={h}
            fill={i === 3 || i === 5 || i === 8 ? "var(--crimson)" : "currentColor"}
            fillOpacity={i === 3 || i === 5 || i === 8 ? 1 : 0.42}
          />
        ))}
      </svg>
    );
  }
  if (art === "prism") {
    return (
      <svg width="70" height="70" viewBox="0 0 70 70" className="project-art" aria-hidden="true">
        <polygon
          points="35,4 64,20 64,50 35,66 6,50 6,20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <polyline points="6,20 35,35 64,20" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <line x1="35" y1="35" x2="35" y2="66" stroke="currentColor" strokeWidth="1.3" />
        <polygon
          points="35,16 52,25 35,35 18,25"
          fill="currentColor"
          fillOpacity="0.2"
          stroke="currentColor"
          strokeDasharray="3 2"
        />
      </svg>
    );
  }
  if (art === "pond") {
    const cells: { r: number; c: number; on: boolean }[] = [];
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        cells.push({ r, c, on: (r + c) % 3 === 0 || (r === 1 && c === 2) });
      }
    }
    return (
      <svg width="58" height="58" viewBox="0 0 58 58" className="project-art" aria-hidden="true">
        {cells.map((cell, idx) => (
          <rect
            key={idx}
            x={cell.c * 14.5}
            y={cell.r * 14.5}
            width="11.5"
            height="11.5"
            fill="currentColor"
            fillOpacity={cell.on ? 0.85 : 0.18}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg width="112" height="70" viewBox="0 0 112 70" className="project-art" aria-hidden="true">
      <line x1="18" y1="18" x2="70" y2="12" stroke="currentColor" strokeOpacity="0.45" />
      <line x1="18" y1="18" x2="46" y2="54" stroke="currentColor" strokeOpacity="0.45" />
      <line x1="70" y1="12" x2="98" y2="44" stroke="currentColor" strokeOpacity="0.45" />
      <line x1="46" y1="54" x2="98" y2="44" stroke="currentColor" strokeOpacity="0.45" />
      <line x1="70" y1="12" x2="46" y2="54" stroke="var(--jade)" strokeWidth="1.8" strokeDasharray="3 3" />
      <rect x="10" y="10" width="16" height="16" fill="var(--jade)" />
      <rect x="62" y="4" width="16" height="16" fill="currentColor" />
      <rect x="38" y="46" width="16" height="16" fill="var(--jade)" />
      <rect x="90" y="36" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" />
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

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({ rx: -py * 5.5, ry: px * 5.5 });
  };

  return (
    <motion.button
      type="button"
      className={`project-card theme-${project.theme}`}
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
      <div className="project-top">
        <span className="project-meta">
          {project.layout === "wide" ? `${project.repo} / ${project.status}` : project.status}
        </span>
        {project.layout === "compact" && <ProjectArt art={project.art} />}
      </div>

      <div className="project-body">
        <div>
          <h3 className="project-title">{project.title}</h3>
          {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
          <p className="project-desc">{project.summary}</p>
        </div>
        {project.layout === "wide" && <ProjectArt art={project.art} />}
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
          <span>{stars > 0 ? `Star ${stars} / Details` : "Case study"}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </div>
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
        <span className="section-note">Click any card to open technical dossier</span>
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
