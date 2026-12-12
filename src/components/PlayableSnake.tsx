import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Bot, Gamepad2 } from "lucide-react";

interface GridCell {
  col: number;
  row: number;
  count: number;
  date: string;
}

interface PlayableSnakeProps {
  gridCells: GridCell[];
  gridWeeks: number;
  maxDay: number;
  theme: "light" | "dark";
}

type Pt = { c: number; r: number };
type Dir = { dc: number; dr: number };

const DIRS: Dir[] = [
  { dc: 1, dr: 0 },
  { dc: 0, dr: 1 },
  { dc: -1, dr: 0 },
  { dc: 0, dr: -1 },
];

const keyOf = (c: number, r: number) => `${c},${r}`;

function floodCount(start: Pt, blocked: Set<string>, cols: number, cap = 16): number {
  const seen = new Set(blocked);
  const q: Pt[] = [];
  for (const d of DIRS) {
    const nc = start.c + d.dc;
    const nr = start.r + d.dr;
    const k = keyOf(nc, nr);
    if (nc >= 0 && nc < cols && nr >= 0 && nr < 7 && !seen.has(k)) {
      seen.add(k);
      q.push({ c: nc, r: nr });
    }
  }
  let count = 0;
  while (q.length > 0 && count < cap) {
    const cur = q.shift()!;
    count += 1;
    for (const d of DIRS) {
      const nc = cur.c + d.dc;
      const nr = cur.r + d.dr;
      const k = keyOf(nc, nr);
      if (nc >= 0 && nc < cols && nr >= 0 && nr < 7 && !seen.has(k)) {
        seen.add(k);
        q.push({ c: nc, r: nr });
      }
    }
  }
  return count;
}

function bfsNextMove(body: Pt[], targets: Set<string>, cols: number): Pt | null {
  const head = body[body.length - 1];
  const blocked = new Set(body.map((p) => keyOf(p.c, p.r)));

  const candidates = Array.from(targets).map((k) => {
    const [cs, rs] = k.split(",");
    return { c: Number(cs), r: Number(rs) };
  });
  candidates.sort(
    (a, b) =>
      Math.abs(a.c - head.c) +
      Math.abs(a.r - head.r) -
      (Math.abs(b.c - head.c) + Math.abs(b.r - head.r))
  );

  for (const target of candidates.slice(0, 10)) {
    const q: Pt[] = [head];
    const parent = new Map<string, Pt | null>();
    parent.set(keyOf(head.c, head.r), null);

    while (q.length > 0) {
      const cur = q.shift()!;
      if (cur.c === target.c && cur.r === target.r) {
        const path: Pt[] = [];
        let node: Pt | null = cur;
        while (node && !(node.c === head.c && node.r === head.r)) {
          path.push(node);
          node = parent.get(keyOf(node.c, node.r)) || null;
        }
        path.reverse();
        if (path.length > 0) {
          const nextStep = path[0];
          const nextBody = [...body.slice(1), nextStep];
          const nextBlocked = new Set(nextBody.map((p) => keyOf(p.c, p.r)));
          if (floodCount(nextStep, nextBlocked, cols, 12) >= 5) {
            return nextStep;
          }
        }
        break;
      }

      for (const d of DIRS) {
        const nc = cur.c + d.dc;
        const nr = cur.r + d.dr;
        const nk = keyOf(nc, nr);
        if (nc >= 0 && nc < cols && nr >= 0 && nr < 7 && !blocked.has(nk) && !parent.has(nk)) {
          parent.set(nk, cur);
          q.push({ c: nc, r: nr });
        }
      }
    }
  }

  // Safe fallback step maximizing open space
  let best: Pt | null = null;
  let bestScore = -1;
  for (const d of DIRS) {
    const nc = head.c + d.dc;
    const nr = head.r + d.dr;
    const nk = keyOf(nc, nr);
    if (nc >= 0 && nc < cols && nr >= 0 && nr < 7 && !blocked.has(nk)) {
      const nextBody = [...body.slice(1), { c: nc, r: nr }];
      const sc = floodCount({ c: nc, r: nr }, new Set(nextBody.map((p) => keyOf(p.c, p.r))), cols, 16);
      if (sc > bestScore) {
        bestScore = sc;
        best = { c: nc, r: nr };
      }
    }
  }
  return best;
}

export function PlayableSnake({ gridCells, gridWeeks, maxDay, theme }: PlayableSnakeProps) {
  const cols = Math.max(gridWeeks, 53);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const initialCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const c of gridCells) {
      if (c.count > 0) map.set(keyOf(c.col, c.row), c.count);
    }
    return map;
  }, [gridCells]);

  const totalActive = initialCounts.size;

  const [mode, setMode] = useState<"auto" | "manual">("auto");
  const [running, setRunning] = useState(true);
  const [speedMs, setSpeedMs] = useState(110);
  const [eatenCount, setEatenCount] = useState(0);
  const [statusMsg, setStatusMsg] = useState("Auto-pilot BFS eating real 53x7 commits");

  const bodyRef = useRef<Pt[]>([
    { c: 0, r: 0 },
    { c: 1, r: 0 },
    { c: 2, r: 0 },
    { c: 3, r: 0 },
    { c: 4, r: 0 },
    { c: 5, r: 0 },
  ]);
  const dirRef = useRef<Dir>({ dc: 1, dr: 0 });
  const queuedDirRef = useRef<Dir | null>(null);
  const remainingRef = useRef<Set<string>>(new Set(initialCounts.keys()));
  const flashRef = useRef<Map<string, number>>(new Map());

  const resetArena = useCallback(
    (nextMode?: "auto" | "manual") => {
      bodyRef.current = [
        { c: 0, r: 0 },
        { c: 1, r: 0 },
        { c: 2, r: 0 },
        { c: 3, r: 0 },
        { c: 4, r: 0 },
        { c: 5, r: 0 },
      ];
      dirRef.current = { dc: 1, dr: 0 };
      queuedDirRef.current = null;
      remainingRef.current = new Set(initialCounts.keys());
      flashRef.current.clear();
      setEatenCount(0);
      setRunning(true);
      const activeMode = nextMode ?? mode;
      setStatusMsg(
        activeMode === "auto"
          ? "Auto-pilot BFS eating real 53x7 commits"
          : "Manual mode: use Arrow keys, WASD, or D-pad"
      );
    },
    [initialCounts, mode]
  );

  const steer = useCallback(
    (dc: number, dr: number) => {
      const cur = dirRef.current;
      // Strict anti-U-turn guard: ignore 180-degree reversal onto neck
      if (cur.dc + dc === 0 && cur.dr + dr === 0) return;
      queuedDirRef.current = { dc, dr };
      if (mode !== "manual") {
        setMode("manual");
        setStatusMsg("Manual control active (strict anti-U-turn)");
      }
      if (!running) setRunning(true);
    },
    [mode, running]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== "manual") return;
      const map: Record<string, [number, number]> = {
        ArrowUp: [0, -1],
        KeyW: [0, -1],
        ArrowDown: [0, 1],
        KeyS: [0, 1],
        ArrowLeft: [-1, 0],
        KeyA: [-1, 0],
        ArrowRight: [1, 0],
        KeyD: [1, 0],
      };
      const delta = map[e.code];
      if (!delta) return;
      e.preventDefault();
      steer(delta[0], delta[1]);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, steer]);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const emptyCol = styles.getPropertyValue("--snake-empty").trim() || "#e3ddd1";
    const lvls = [
      styles.getPropertyValue("--snake-lvl1").trim() || "#e8b954",
      styles.getPropertyValue("--snake-lvl2").trim() || "#4a7ae6",
      styles.getPropertyValue("--snake-lvl3").trim() || "#169087",
      styles.getPropertyValue("--snake-lvl4").trim() || "#d93829",
    ];
    const headCol = styles.getPropertyValue("--snake-head").trim() || "#141413";
    const eyeCol = styles.getPropertyValue("--snake-eye").trim() || "#f4f1ea";
    const paperAlt = styles.getPropertyValue("--paper-alt").trim() || "#eae5da";

    const cell = 15;
    const gap = 4;
    const step = cell + gap;
    const pad = 6;
    const w = cols * step - gap + pad * 2;
    const h = 7 * step - gap + pad * 2;

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    ctx.fillStyle = paperAlt;
    ctx.fillRect(0, 0, w, h);

    // Draw 53x7 cells
    const now = performance.now();
    for (let c = 0; c < cols; c += 1) {
      for (let r = 0; r < 7; r += 1) {
        const k = keyOf(c, r);
        const x = pad + c * step;
        const y = pad + r * step;
        const flashUntil = flashRef.current.get(k);
        if (flashUntil && flashUntil > now) {
          ctx.fillStyle = eyeCol;
        } else if (remainingRef.current.has(k)) {
          const cnt = initialCounts.get(k) || 1;
          const ratio = cnt / Math.max(maxDay, 1);
          ctx.fillStyle =
            ratio <= 0.15 ? lvls[0] : ratio <= 0.4 ? lvls[1] : ratio <= 0.72 ? lvls[2] : lvls[3];
        } else {
          ctx.fillStyle = emptyCol;
        }
        ctx.beginPath();
        ctx.roundRect(x, y, cell, cell, 2);
        ctx.fill();
      }
    }

    // Draw 6-segment tapering snake strictly inside grid cells
    const body = bodyRef.current;
    for (let i = 0; i < body.length; i += 1) {
      const seg = body[i];
      const isHead = i === body.length - 1;
      const ratio = (i + 1) / body.length;
      const sz = isHead ? cell : Math.max(7, cell * (0.52 + ratio * 0.44));
      const inset = (cell - sz) / 2;
      const x = pad + seg.c * step + inset;
      const y = pad + seg.r * step + inset;

      ctx.globalAlpha = isHead ? 1 : 0.45 + ratio * 0.5;
      ctx.fillStyle = headCol;
      ctx.beginPath();
      ctx.roundRect(x, y, sz, sz, isHead ? 3 : 2);
      ctx.fill();

      if (isHead) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = eyeCol;
        ctx.fillRect(x + 3.2, y + 3.8, 2.8, 2.8);
        ctx.fillRect(x + sz - 6.0, y + 3.8, 2.8, 2.8);
      }
    }
    ctx.globalAlpha = 1;
  }, [cols, initialCounts, maxDay]);

  useEffect(() => {
    drawFrame();
  }, [drawFrame, theme]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const body = bodyRef.current;
      const head = body[body.length - 1];
      let nextPt: Pt | null = null;

      if (mode === "auto") {
        if (remainingRef.current.size === 0) {
          resetArena("auto");
          drawFrame();
          return;
        }
        nextPt = bfsNextMove(body, remainingRef.current, cols);
        if (nextPt) {
          dirRef.current = { dc: nextPt.c - head.c, dr: nextPt.r - head.r };
        }
      } else {
        if (queuedDirRef.current) {
          dirRef.current = queuedDirRef.current;
          queuedDirRef.current = null;
        }
        const cand = { c: head.c + dirRef.current.dc, r: head.r + dirRef.current.dr };
        const bodySet = new Set(body.slice(1).map((p) => keyOf(p.c, p.r)));
        if (
          cand.c < 0 ||
          cand.c >= cols ||
          cand.r < 0 ||
          cand.r >= 7 ||
          bodySet.has(keyOf(cand.c, cand.r))
        ) {
          setRunning(false);
          setStatusMsg("Arena wall or self-collision hit. Press Reset to play again.");
          drawFrame();
          return;
        }
        nextPt = cand;
      }

      if (!nextPt) {
        resetArena("auto");
        drawFrame();
        return;
      }

      const nextBody = [...body.slice(1), nextPt];
      bodyRef.current = nextBody;

      const nk = keyOf(nextPt.c, nextPt.r);
      if (remainingRef.current.has(nk)) {
        remainingRef.current.delete(nk);
        flashRef.current.set(nk, performance.now() + 260);
        const eaten = totalActive - remainingRef.current.size;
        setEatenCount(eaten);
        if (remainingRef.current.size === 0 && mode === "manual") {
          setRunning(false);
          setStatusMsg(`Cleared all ${totalActive} active commit days!`);
        }
      }

      drawFrame();
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [running, mode, speedMs, cols, totalActive, resetArena, drawFrame]);

  return (
    <section id="arena" className="shell section-block">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-swatch" aria-hidden="true" />
          <span className="section-index">04</span>
          <h2 className="section-title">Playable Strict-Grid Snake</h2>
        </div>
        <span className="section-note">Real 53x7 contribution matrix with zero self-collision</span>
      </div>

      <div className="snake-console">
        <div className="snake-toolbar">
          <div className="snake-controls">
            <button
              type="button"
              className={`ctrl-btn${mode === "auto" ? " active" : ""}`}
              onClick={() => {
                setMode("auto");
                setRunning(true);
                setStatusMsg("Auto-pilot BFS eating real 53x7 commits");
              }}
            >
              <Bot size={14} aria-hidden="true" />
              <span>Auto BFS</span>
            </button>
            <button
              type="button"
              className={`ctrl-btn${mode === "manual" ? " active" : ""}`}
              onClick={() => {
                setMode("manual");
                setRunning(true);
                setStatusMsg("Manual mode: use Arrow keys, WASD, or D-pad");
              }}
            >
              <Gamepad2 size={14} aria-hidden="true" />
              <span>Play Manual</span>
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => setRunning((r) => !r)}
              aria-label={running ? "Pause snake" : "Resume snake"}
            >
              {running ? <Pause size={14} /> : <Play size={14} />}
              <span>{running ? "Pause" : "Resume"}</span>
            </button>
            <button type="button" className="ctrl-btn" onClick={() => resetArena()}>
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="snake-controls" aria-label="Speed controls">
            {[
              { label: "Chill", ms: 165 },
              { label: "Arcade", ms: 110 },
              { label: "Turbo", ms: 65 },
            ].map((sp) => (
              <button
                key={sp.label}
                type="button"
                className={`ctrl-btn${speedMs === sp.ms ? " active" : ""}`}
                onClick={() => setSpeedMs(sp.ms)}
              >
                {sp.label}
              </button>
            ))}
          </div>
        </div>

        <div className="snake-stage">
          <div className="snake-canvas-wrap">
            <canvas
              ref={canvasRef}
              className="snake-canvas"
              aria-label="Interactive 53x7 GitHub contribution snake game"
            />
          </div>

          <div className="snake-bottom">
            <div className="snake-stats">
              <strong>
                {eatenCount} / {totalActive} active days cleared
              </strong>{" "}
              / {statusMsg}
            </div>

            <div className="dpad" role="group" aria-label="Directional controls">
              <span />
              <button
                type="button"
                className="dpad-btn"
                onClick={() => steer(0, -1)}
                aria-label="Move up"
              >
                U
              </button>
              <span />
              <button
                type="button"
                className="dpad-btn"
                onClick={() => steer(-1, 0)}
                aria-label="Move left"
              >
                L
              </button>
              <button
                type="button"
                className="dpad-btn"
                onClick={() => steer(0, 1)}
                aria-label="Move down"
              >
                D
              </button>
              <button
                type="button"
                className="dpad-btn"
                onClick={() => steer(1, 0)}
                aria-label="Move right"
              >
                R
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
