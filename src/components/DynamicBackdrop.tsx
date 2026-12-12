import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface DynamicBackdropProps {
  theme: "light" | "dark";
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  kind: "cross" | "square" | "dot" | "diamond";
  tone: "ink" | "crimson" | "cobalt" | "ochre" | "jade";
  depth: number;
  angle: number;
  spin: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  square: boolean;
}

export function DynamicBackdrop({ theme }: DynamicBackdropProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.0005,
  });

  // Normalized pointer motion values (-1 .. 1) with spring damping
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 70, damping: 24 });
  const mouseY = useSpring(rawMouseY, { stiffness: 70, damping: 24 });

  // Multi-depth scroll + pointer transforms (GPU-only translate3d / rotate)
  const gridY = useTransform(smoothScroll, [0, 1], [0, reducedMotion ? 0 : -110]);
  const gridX = useTransform(mouseX, [-1, 1], reducedMotion ? [0, 0] : [12, -12]);

  const farY = useTransform(smoothScroll, [0, 1], [0, reducedMotion ? 0 : -240]);
  const farX = useTransform(mouseX, [-1, 1], reducedMotion ? [0, 0] : [22, -22]);
  const farRot = useTransform(smoothScroll, [0, 1], [0, reducedMotion ? 0 : 75]);

  const midY = useTransform(smoothScroll, [0, 1], [0, reducedMotion ? 0 : -420]);
  const midX = useTransform(mouseX, [-1, 1], reducedMotion ? [0, 0] : [-30, 30]);
  const midYMouse = useTransform(mouseY, [-1, 1], reducedMotion ? [0, 0] : [-18, 18]);
  const midRot = useTransform(smoothScroll, [0, 1], [0, reducedMotion ? 0 : -120]);

  const nearY = useTransform(smoothScroll, [0, 1], [0, reducedMotion ? 0 : -620]);
  const nearX = useTransform(mouseX, [-1, 1], reducedMotion ? [0, 0] : [40, -40]);
  const railScaleY = useTransform(smoothScroll, [0, 1], [0.06, 1]);

  // Global passive pointer listener for Framer Motion spring layers
  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (e: PointerEvent) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      rawMouseX.set((e.clientX / w) * 2 - 1);
      rawMouseY.set((e.clientY / h) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawMouseX, rawMouseY, reducedMotion]);

  // Lightweight interactive 2D geometric particle & click-ripple canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const kinds: Particle["kind"][] = ["cross", "square", "dot", "diamond"];
    const tones: Particle["tone"][] = ["ink", "ink", "crimson", "cobalt", "ochre", "jade"];

    // Deterministic seeded distribution so initial frame is balanced across viewport
    const particles: Particle[] = Array.from({ length: 28 }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((i * 4253 + 17389) % 233280) / 233280;
      // Bias slightly toward outer edges so center cards stay crisp while gutters sparkle
      const edgeBand = i % 3 === 0 ? r1 * 0.18 : i % 3 === 1 ? 0.82 + r1 * 0.18 : r1;
      return {
        x: edgeBand * width,
        y: r2 * height,
        vx: (r1 - 0.5) * 0.24,
        vy: (r2 - 0.5) * 0.22 - 0.06,
        size: 3.5 + (i % 4) * 1.4,
        kind: kinds[i % kinds.length],
        tone: tones[i % tones.length],
        depth: 0.35 + (i % 5) * 0.16,
        angle: r1 * Math.PI,
        spin: ((i % 2 === 0 ? 1 : -1) * (0.003 + (i % 3) * 0.002)),
      };
    });

    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999 };
    let lastScrollY = window.scrollY;
    let scrollVel = 0;

    const getPalette = () => {
      const s = getComputedStyle(document.documentElement);
      return {
        ink: s.getPropertyValue("--ink-muted").trim() || "#6c6860",
        crimson: s.getPropertyValue("--crimson").trim() || "#d93829",
        cobalt: s.getPropertyValue("--cobalt").trim() || "#2352c4",
        ochre: s.getPropertyValue("--ochre").trim() || "#e29e1b",
        jade: s.getPropertyValue("--jade").trim() || "#0f766e",
      };
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      if (ripples.length > 6) ripples.shift();
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 72,
        alpha: 0.45,
        square: ripples.length % 2 === 0,
      });
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollVel = Math.max(-22, Math.min(22, scrollVel + dy * 0.18));
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    let palette = getPalette();
    let seenTheme = themeRef.current;

    const drawParticles = () => {
      if (seenTheme !== themeRef.current) {
        seenTheme = themeRef.current;
        palette = getPalette();
      }

      ctx.clearRect(0, 0, width, height);
      scrollVel *= 0.88;

      for (const p of particles) {
        if (!reducedMotion) {
          // Gentle pointer repulsion for playful interactive feel
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 15000) {
            const dist = Math.sqrt(distSq);
            const force = ((122 - dist) / 122) * 0.36;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }

          p.vx *= 0.96;
          p.vy *= 0.96;
          p.x += p.vx + 0.08 * p.depth;
          p.y += p.vy - scrollVel * 0.22 * p.depth;
          p.angle += p.spin;

          // Seamless viewport wrap
          if (p.x < -16) p.x = width + 16;
          if (p.x > width + 16) p.x = -16;
          if (p.y < -16) p.y = height + 16;
          if (p.y > height + 16) p.y = -16;
        }

        const col = palette[p.tone];
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.strokeStyle = col;
        ctx.fillStyle = col;
        ctx.globalAlpha = p.tone === "ink" ? 0.26 : 0.42;
        ctx.lineWidth = 1.35;

        const r = p.size;
        if (p.kind === "cross") {
          ctx.beginPath();
          ctx.moveTo(-r, 0);
          ctx.lineTo(r, 0);
          ctx.moveTo(0, -r);
          ctx.lineTo(0, r);
          ctx.stroke();
        } else if (p.kind === "square") {
          ctx.strokeRect(-r * 0.8, -r * 0.8, r * 1.6, r * 1.6);
        } else if (p.kind === "diamond") {
          ctx.beginPath();
          ctx.moveTo(0, -r);
          ctx.lineTo(r, 0);
          ctx.lineTo(0, r);
          ctx.lineTo(-r, 0);
          ctx.closePath();
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Click ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.radius += 2.6;
        rp.alpha *= 0.93;
        if (rp.alpha < 0.02 || rp.radius >= rp.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = palette.crimson;
        ctx.globalAlpha = rp.alpha;
        ctx.lineWidth = 1.4;
        if (rp.square) {
          ctx.translate(rp.x, rp.y);
          ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-rp.radius * 0.7, -rp.radius * 0.7, rp.radius * 1.4, rp.radius * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawParticles);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawParticles);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    drawParticles();

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  return (
    <div className="backdrop-root" aria-hidden="true">
      {/* Layer 0: Scroll & Cursor Shifting Architectural Drafting Grid */}
      <motion.div className="backdrop-grid" style={{ x: gridX, y: gridY }} />

      {/* Desktop Outer Gutter Coordinate Rulers (GPU scaleY only) */}
      <div className="backdrop-rail backdrop-rail-left">
        <motion.span className="rail-progress" style={{ scaleY: railScaleY }} />
      </div>
      <div className="backdrop-rail backdrop-rail-right">
        <motion.span className="rail-progress" style={{ scaleY: railScaleY }} />
      </div>

      {/* Layer 1: Far Slow Parallax Architectural Forms */}
      <motion.div className="backdrop-layer" style={{ x: farX, y: farY }}>
        {/* Top-left large orbital drafting ring */}
        <motion.svg
          viewBox="0 0 260 260"
          className="bg-shape bg-orbit-tl"
          style={{ rotate: farRot }}
        >
          <circle cx="130" cy="130" r="112" fill="none" stroke="var(--rule-soft)" strokeWidth="1.2" strokeDasharray="5 8" />
          <circle cx="130" cy="130" r="76" fill="none" stroke="var(--rule-soft)" strokeWidth="1" />
          <circle cx="130" cy="18" r="5" fill="var(--crimson)" />
          <line x1="130" y1="112" x2="130" y2="148" stroke="var(--ink-muted)" strokeWidth="1" />
          <line x1="112" y1="130" x2="148" y2="130" stroke="var(--ink-muted)" strokeWidth="1" />
        </motion.svg>

        {/* Mid-right bold translucent Crimson Sun Disc */}
        <svg viewBox="0 0 220 220" className="bg-shape bg-disc-mr">
          <circle cx="110" cy="110" r="88" fill="var(--crimson)" fillOpacity="0.11" />
          <circle cx="110" cy="110" r="88" fill="none" stroke="var(--crimson)" strokeOpacity="0.32" strokeWidth="1.2" />
          <circle cx="110" cy="110" r="52" fill="none" stroke="var(--crimson)" strokeOpacity="0.22" strokeDasharray="10 8" strokeWidth="1.2" />
        </svg>

        {/* Lower-left isometric wireframe hexagon */}
        <motion.svg
          viewBox="0 0 200 200"
          className="bg-shape bg-hex-bl"
          style={{ rotate: midRot }}
        >
          <polygon points="100,14 176,57 176,143 100,186 24,143 24,57" fill="none" stroke="var(--cobalt)" strokeOpacity="0.28" strokeWidth="1.4" />
          <polyline points="24,57 100,100 176,57" fill="none" stroke="var(--cobalt)" strokeOpacity="0.2" strokeWidth="1.1" />
          <line x1="100" y1="100" x2="100" y2="186" stroke="var(--cobalt)" strokeOpacity="0.2" strokeWidth="1.1" />
        </motion.svg>
      </motion.div>

      {/* Layer 2: Mid-Speed Playful Pop-Ink Geometric Accents */}
      <motion.div className="backdrop-layer" style={{ x: midX, y: midY }}>
        <motion.div style={{ y: midYMouse }}>
          {/* Cobalt diagonal stepped block (left gutter) */}
          <svg viewBox="0 0 90 90" className="bg-shape bg-accent-l1">
            <rect x="8" y="8" width="24" height="24" fill="var(--cobalt)" fillOpacity="0.2" stroke="var(--cobalt)" strokeOpacity="0.55" strokeWidth="1.3" />
            <rect x="28" y="28" width="24" height="24" fill="var(--cobalt)" fillOpacity="0.12" stroke="var(--cobalt)" strokeOpacity="0.4" strokeWidth="1.2" />
            <rect x="48" y="48" width="16" height="16" fill="var(--crimson)" fillOpacity="0.65" />
          </svg>

          {/* Ochre pixel cluster (right gutter lower) */}
          <svg viewBox="0 0 96 96" className="bg-shape bg-accent-r2">
            <rect x="8" y="12" width="18" height="18" fill="var(--ochre)" fillOpacity="0.34" />
            <rect x="30" y="12" width="18" height="18" fill="none" stroke="var(--ochre)" strokeOpacity="0.65" strokeWidth="1.3" />
            <rect x="30" y="34" width="18" height="18" fill="var(--ochre)" fillOpacity="0.52" />
            <rect x="52" y="34" width="18" height="18" fill="var(--jade)" fillOpacity="0.35" />
            <rect x="52" y="56" width="18" height="18" fill="none" stroke="var(--jade)" strokeOpacity="0.6" strokeWidth="1.3" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Layer 2B: Fast Foreground Corner Geometric Accents */}
      <motion.div className="backdrop-layer" style={{ x: nearX, y: nearY }}>
        <svg viewBox="0 0 64 64" className="bg-shape bg-near-r1">
          <polygon points="32,6 58,32 32,58 6,32" fill="none" stroke="var(--jade)" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="4" fill="var(--jade)" fillOpacity="0.7" />
        </svg>

        <svg viewBox="0 0 64 64" className="bg-shape bg-near-l2">
          <rect x="14" y="14" width="36" height="36" fill="none" stroke="var(--crimson)" strokeOpacity="0.48" strokeWidth="1.5" />
          <line x1="6" y1="32" x2="58" y2="32" stroke="var(--crimson)" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="32" y1="6" x2="32" y2="58" stroke="var(--crimson)" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Layer 3: Interactive Mouse-Repelling Geometric Particles & Click Ripples */}
      <canvas ref={canvasRef} className="backdrop-canvas" />
    </div>
  );
}
