import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Gamepad2, Move } from "lucide-react";
import { DISCIPLINES, type DisciplineKey } from "../data/portfolioContent";
import { ThreeSkylineCanvas } from "./ThreeSkylineCanvas";

interface HeroSceneProps {
  theme: "light" | "dark";
  totalContributions: number;
  weekly16: number[];
  onSelectDiscipline: (key: Exclude<DisciplineKey, "all">) => void;
}

export function HeroScene({
  theme,
  totalContributions,
  weekly16,
  onSelectDiscipline,
}: HeroSceneProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const [hoveredDisc, setHoveredDisc] = useState<"ai" | "xr" | "game" | null>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.9], [1, prefersReduced ? 1 : 0.45]);

  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      scrollProgressRef.current = latest;
    });
  }, [scrollYProgress]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <section id="top" ref={sectionRef} className="shell hero-wrap">
      <div className="hero-frame">
        <div className="hero-topbar">
          <span>ValentinusMarvel / Interactive Portfolio 2026</span>
          <span>{totalContributions.toLocaleString()} yearly contributions</span>
        </div>

        <div className="hero-grid">
          <div
            className="hero-stage"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <ThreeSkylineCanvas
              weekly16={weekly16}
              theme={theme}
              activeDiscipline={hoveredDisc}
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              reducedMotion={prefersReduced}
            />

            <motion.div
              className="hero-overlay-copy"
              style={{ y: titleY, opacity: titleOpacity }}
            >
              <h1 className="hero-name">Valentinus Marvel</h1>
              <div className="hero-hint">
                <Move size={13} aria-hidden="true" />
                <span>Move pointer or scroll to shift 3D commit skyline</span>
              </div>
            </motion.div>

            <div className="hero-footer-strip">
              <p className="hero-statement">
                Multidisciplinary software builder working across privacy-preserving AI,
                interactive 3D WebXR laboratories, and indie game development.
              </p>
              <div className="hero-cta-row">
                <a href="#work" className="btn-primary">
                  <span>Explore work</span>
                  <ArrowDownRight size={15} aria-hidden="true" />
                </a>
                <a href="#arena" className="btn-secondary">
                  <Gamepad2 size={15} aria-hidden="true" />
                  <span>Play Snake</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hero-disciplines" role="region" aria-label="Core disciplines">
            {DISCIPLINES.map((disc) => (
              <button
                key={disc.index}
                type="button"
                className={`disc-row accent-${disc.accent}${disc.invert ? " is-invert" : ""}`}
                onMouseEnter={() => setHoveredDisc(disc.key)}
                onMouseLeave={() => setHoveredDisc(null)}
                onFocus={() => setHoveredDisc(disc.key)}
                onBlur={() => setHoveredDisc(null)}
                onClick={() => onSelectDiscipline(disc.key)}
              >
                <span className="disc-idx">{disc.index}</span>
                <span className="disc-title">{disc.title}</span>
                <span className="disc-summary">{disc.summary}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
