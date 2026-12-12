import { useState } from "react";

interface LanguageItem {
  name: string;
  bytes: number;
  pct: number;
}

interface TelemetryProps {
  updatedDate: string;
  totalContributions: number;
  totalCommits: number;
  totalPrs: number;
  repoCount: number;
  totalStars: number;
  followers: number;
  currentStreak: number;
  longestStreak: number;
  weekly16: number[];
  topLanguages: LanguageItem[];
}

const LANG_TOKEN: Record<string, string> = {
  "C#": "var(--lang-cs)",
  Python: "var(--lang-py)",
  TypeScript: "var(--lang-ts)",
  PHP: "var(--lang-php)",
  JavaScript: "var(--lang-js)",
  CSS: "var(--lang-css)",
  Java: "var(--lang-java)",
  ShaderLab: "var(--lang-shader)",
};

export function TelemetrySection(props: TelemetryProps) {
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);
  const [activeLang, setActiveLang] = useState<string | null>(null);

  const weekly = props.weekly16;
  const peak = Math.max(...weekly, 1);
  const peakIdx = weekly.indexOf(Math.max(...weekly));
  const sqrtPeak = Math.sqrt(peak);

  const readoutText =
    hoveredWeek !== null
      ? `Week ${hoveredWeek + 1} of 16: ${weekly[hoveredWeek]} commits`
      : `Peak week: ${peak} commits`;

  return (
    <section id="telemetry" className="shell section-block">
      <div className="section-head">
        <div className="section-title-group">
          <span className="section-swatch" aria-hidden="true" />
          <span className="section-index">03</span>
          <h2 className="section-title">Live GitHub Telemetry</h2>
        </div>
        <span className="section-note">Synced {props.updatedDate} across public &amp; private repos</span>
      </div>

      <div className="telemetry-frame">
        <div className="tel-left">
          <div className="panel-strip">
            <span>Telemetry ledger</span>
            <span>Hover bars to inspect weekly volume</span>
          </div>

          <div className="kpi-cross">
            <div className="kpi-cell">
              <p className="kpi-label">Yearly contributions</p>
              <p className="kpi-val is-crimson">{props.totalContributions.toLocaleString()}</p>
              <p className="kpi-sub">last 12 months</p>
            </div>
            <div className="kpi-cell">
              <p className="kpi-label">Streak (current / best)</p>
              <p className="kpi-val">
                {props.currentStreak}d / {props.longestStreak}d
              </p>
              <p className="kpi-sub">active cadence</p>
            </div>
            <div className="kpi-cell">
              <p className="kpi-label">Pull requests</p>
              <p className="kpi-val">{props.totalPrs.toLocaleString()}</p>
              <p className="kpi-sub">{props.totalCommits.toLocaleString()} total commits</p>
            </div>
            <div className="kpi-cell">
              <p className="kpi-label">Original repositories</p>
              <p className="kpi-val">{props.repoCount}</p>
              <p className="kpi-sub">
                {props.totalStars} stars, {props.followers} followers
              </p>
            </div>
          </div>

          <div className="pulse-area">
            <div className="pulse-head">
              <strong>16-week contribution pulse</strong>
              <span className="pulse-readout">{readoutText}</span>
            </div>

            <div className="pulse-bars" role="group" aria-label="16-week contribution bar chart">
              {weekly.map((val, i) => {
                const isPeak = i === peakIdx && val > 0;
                const isZero = val === 0;
                const hPct = isZero ? 4 : Math.max(10, (Math.sqrt(val) / sqrtPeak) * 86);
                return (
                  <button
                    key={i}
                    type="button"
                    className={`pulse-col${isPeak ? " is-peak" : ""}${isZero ? " is-zero" : ""}${hoveredWeek === i ? " active" : ""}`}
                    onMouseEnter={() => setHoveredWeek(i)}
                    onMouseLeave={() => setHoveredWeek(null)}
                    onFocus={() => setHoveredWeek(i)}
                    onBlur={() => setHoveredWeek(null)}
                    aria-label={`Week ${i + 1}: ${val} contributions`}
                  >
                    {isPeak && <span className="pulse-peak-tag">{val}</span>}
                    <span className="pulse-bar" style={{ height: `${hPct}%` }} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="tel-right">
          <div className="panel-strip">
            <span>Language footprint</span>
            <span>Top {props.topLanguages.length} languages</span>
          </div>

          <div className="lang-body">
            <div className="lang-tape" role="group" aria-label="Language distribution bar">
              {props.topLanguages.map((lang) => {
                const isSel = activeLang === lang.name;
                return (
                  <button
                    key={lang.name}
                    type="button"
                    className={`lang-seg${isSel ? " active" : ""}`}
                    style={{
                      flexGrow: lang.pct,
                      backgroundColor: LANG_TOKEN[lang.name] || "var(--ink-muted)",
                      opacity: activeLang && !isSel ? 0.35 : 1,
                    }}
                    onMouseEnter={() => setActiveLang(lang.name)}
                    onMouseLeave={() => setActiveLang(null)}
                    onClick={() => setActiveLang(isSel ? null : lang.name)}
                    aria-label={`${lang.name}: ${lang.pct.toFixed(1)}%`}
                  />
                );
              })}
            </div>

            <div className="lang-grid">
              {props.topLanguages.map((lang) => {
                const dimmed = activeLang !== null && activeLang !== lang.name;
                return (
                  <button
                    key={lang.name}
                    type="button"
                    className={`lang-item${dimmed ? " dimmed" : ""}`}
                    onMouseEnter={() => setActiveLang(lang.name)}
                    onMouseLeave={() => setActiveLang(null)}
                    onClick={() => setActiveLang(activeLang === lang.name ? null : lang.name)}
                  >
                    <span className="lang-left">
                      <span
                        className="lang-swatch"
                        style={{ backgroundColor: LANG_TOKEN[lang.name] || "var(--ink-muted)" }}
                        aria-hidden="true"
                      />
                      <span>{lang.name}</span>
                    </span>
                    <span className="lang-pct">{lang.pct.toFixed(1)}%</span>
                  </button>
                );
              })}
            </div>

            <div className="lang-foot">
              <span>
                {activeLang
                  ? `${activeLang}: ${(
                      (props.topLanguages.find((l) => l.name === activeLang)?.bytes || 0) / 1024
                    ).toFixed(0)} KB indexed`
                  : "Weighted across original repos"}
              </span>
              <span>Daily 00:00 UTC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
