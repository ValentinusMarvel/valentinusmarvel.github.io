import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";

function MagneticTile({
  children,
  className,
  href,
  onClick,
}: {
  children: React.ReactNode;
  className: string;
  href?: string;
  onClick?: () => void;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reducedMotion = Boolean(useReducedMotion());

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={className}
        onPointerMove={handleMove}
        onPointerLeave={() => setOffset({ x: 0, y: 0 })}
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      className={className}
      onClick={onClick}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
    >
      {children}
    </motion.button>
  );
}

export function ConnectFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("valentinus.marvel06@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:valentinus.marvel06@gmail.com";
    }
  };

  return (
    <footer id="connect" className="shell footer-wrap">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-swatch" aria-hidden="true" />
          <span className="section-index">05</span>
          <h2 className="section-title">Connect &amp; Channels</h2>
        </div>
        <span className="section-note">Direct verified links, magnetic hover</span>
      </div>

      <div className="connect-grid">
        <MagneticTile className="connect-tile is-crimson" onClick={handleCopyEmail}>
          <div>
            <p className="connect-label">{copied ? "Email copied" : "Copy Email"}</p>
            <p className="connect-sub">valentinus.marvel06@gmail.com</p>
          </div>
          {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </MagneticTile>

        <MagneticTile className="connect-tile is-invert" href="https://github.com/ValentinusMarvel">
          <div>
            <p className="connect-label">GitHub Profile</p>
            <p className="connect-sub">@ValentinusMarvel</p>
          </div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </MagneticTile>

        <MagneticTile className="connect-tile" href="https://valentinusmarvel.itch.io">
          <div>
            <p className="connect-label">itch.io</p>
            <p className="connect-sub">valentinusmarvel.itch.io</p>
          </div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </MagneticTile>

        <MagneticTile className="connect-tile" href="https://www.kaggle.com/valentinusmarvel06">
          <div>
            <p className="connect-label">Kaggle</p>
            <p className="connect-sub">valentinusmarvel06</p>
          </div>
          <ArrowUpRight size={18} aria-hidden="true" />
        </MagneticTile>
      </div>

      <div className="colophon">
        <span>Valentinus Marvel / Swiss Editorial Pop-Ink Portfolio</span>
        <a href="#top" className="nav-link">
          Back to top
        </a>
      </div>
    </footer>
  );
}
