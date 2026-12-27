import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { STICKER_TAGS, TECH_STACK } from "../data/portfolioContent";

const ACCENT_VAR: Record<string, string> = {
  crimson: "var(--crimson)",
  cobalt: "var(--cobalt)",
  ochre: "var(--ochre)",
  jade: "var(--jade)",
};

export function TechStack() {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());
  const totalTools = TECH_STACK.reduce((sum, grp) => sum + grp.items.length, 0);

  return (
    <section id="stack" className="shell section-block">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-swatch" aria-hidden="true" />
          <span className="section-index">02</span>
          <h2 className="section-title">Tech Stack</h2>
        </div>
        <span className="section-note">Languages, frameworks &amp; engines</span>
      </div>

      <div className="stack-frame">
        <div className="stack-ledger">
          {TECH_STACK.map((grp) => {
            const isSel = selectedGroup === grp.index;
            return (
              <button
                key={grp.index}
                type="button"
                className={`stack-row${isSel ? " selected" : ""}`}
                onClick={() => setSelectedGroup(isSel ? null : grp.index)}
              >
                <div className="stack-row-head">
                  <span className="stack-cat">
                    <span
                      className="stack-dot"
                      style={{ backgroundColor: ACCENT_VAR[grp.accent] }}
                      aria-hidden="true"
                    />
                    <span>{grp.category}</span>
                  </span>
                  <span className="section-index">{grp.index}</span>
                </div>
                <p className="stack-items">{grp.items.join(", ")}</p>
              </button>
            );
          })}
        </div>

        <div ref={boardRef} className="sticker-board">
          <div className="sticker-head">
            <span>Core tools</span>
            <button
              type="button"
              className="sticker-reset"
              onClick={() => {
                setSelectedGroup(null);
                setResetKey((k) => k + 1);
              }}
            >
              <RotateCcw size={11} style={{ display: "inline", marginRight: 5 }} aria-hidden="true" />
              Reset
            </button>
          </div>

          <div key={resetKey} className="sticker-canvas">
            {STICKER_TAGS.map((st) => {
              const dimmed = selectedGroup !== null && selectedGroup !== st.group;
              return (
                <motion.div
                  key={st.label}
                  drag={!reducedMotion}
                  dragConstraints={boardRef}
                  dragElastic={0.18}
                  initial={{ rotate: st.rotate }}
                  animate={{
                    rotate: dimmed ? st.rotate : st.rotate,
                    opacity: dimmed ? 0.3 : 1,
                    scale: selectedGroup === st.group ? 1.07 : 1,
                  }}
                  whileHover={reducedMotion ? undefined : { scale: 1.08, rotate: 0, zIndex: 10 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`sticker-chip tone-${st.tone}`}
                >
                  {st.label}
                </motion.div>
              );
            })}
          </div>

          <div className="sticker-head">
            <span>4 disciplines</span>
            <span>{totalTools} verified tools</span>
          </div>
        </div>
      </div>
    </section>
  );
}
