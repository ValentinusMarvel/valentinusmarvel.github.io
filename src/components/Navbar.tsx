import { motion, useScroll, useSpring } from "framer-motion";
import { Moon, Sun } from "lucide-react";

interface NavbarProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="nav-wrap">
      <div className="shell nav-inner">
        <a href="#top" className="nav-brand">
          <img src="/favicon.svg" alt="" width="24" height="24" className="nav-emblem" aria-hidden="true" />
          <span>ValentinusMarvel</span>
        </a>

        <nav className="nav-links" aria-label="Primary sections">
          <a href="#work" className="nav-link">
            01 Work
          </a>
          <a href="#stack" className="nav-link">
            02 Stack
          </a>
          <a href="#telemetry" className="nav-link">
            03 Telemetry
          </a>
          <a href="#arena" className="nav-link">
            04 Snake
          </a>
          <a href="#connect" className="nav-link">
            05 Connect
          </a>
        </nav>

        <button
          type="button"
          className="theme-btn"
          onClick={onToggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        >
          {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
          <span>{theme === "light" ? "Dark" : "Light"}</span>
        </button>
      </div>
      <motion.div className="nav-progress" style={{ scaleX }} aria-hidden="true" />
    </header>
  );
}
