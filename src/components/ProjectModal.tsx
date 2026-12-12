import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "../data/portfolioContent";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <span className="project-meta">
                {project.repo} / {project.status}
              </span>
              <button
                type="button"
                className="ctrl-btn"
                onClick={onClose}
                aria-label="Close project dossier"
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>

            <div className="modal-body">
              <div>
                <h3 id="dossier-title" className="project-title">
                  {project.title}
                </h3>
                {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
                <p className="hero-statement">{project.summary}</p>
              </div>

              <div>
                <h4 className="kpi-label">Problem statement</h4>
                <p className="archive-desc">{project.problem}</p>
              </div>

              <div>
                <h4 className="kpi-label">Architecture &amp; engineering</h4>
                <ul className="modal-list">
                  {project.architecture.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="kpi-label">Outcome</h4>
                <p className="archive-desc">{project.outcome}</p>
              </div>

              <div className="project-foot">
                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <span>{project.ctaLabel}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
