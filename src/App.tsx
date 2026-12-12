import { useEffect, useState } from "react";
import githubData from "./data/githubData.json";
import type { DisciplineKey, ProjectCaseStudy } from "./data/portfolioContent";
import { Navbar } from "./components/Navbar";
import { DynamicBackdrop } from "./components/DynamicBackdrop";
import { HeroScene } from "./components/HeroScene";
import { FeaturedWork } from "./components/FeaturedWork";
import { TechStack } from "./components/TechStack";
import { TelemetrySection } from "./components/TelemetrySection";
import { PlayableSnake } from "./components/PlayableSnake";
import { ConnectFooter } from "./components/ConnectFooter";
import { ProjectModal } from "./components/ProjectModal";

function resolveInitialTheme(): "light" | "dark" {
  try {
    const saved = window.localStorage.getItem("vm-theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage failures
  }
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">(resolveInitialTheme);
  const [activeFilter, setActiveFilter] = useState<DisciplineKey>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem("vm-theme", theme);
    } catch {
      // ignore storage failures
    }
  }, [theme]);

  const handleSelectDiscipline = (key: Exclude<DisciplineKey, "all">) => {
    setActiveFilter(key);
    const target = document.getElementById("work");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <DynamicBackdrop theme={theme} />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
      />

      <main className="page-foreground">
        <HeroScene
          theme={theme}
          totalContributions={githubData.total_contributions}
          weekly16={githubData.weekly_16}
          onSelectDiscipline={handleSelectDiscipline}
        />

        <FeaturedWork
          activeFilter={activeFilter}
          onChangeFilter={setActiveFilter}
          onOpenProject={setSelectedProject}
          repoStars={githubData.repo_stars}
        />

        <TechStack />

        <TelemetrySection
          updatedDate={githubData.updated_date}
          totalContributions={githubData.total_contributions}
          totalCommits={githubData.total_commits}
          totalPrs={githubData.total_prs}
          repoCount={githubData.repo_count}
          totalStars={githubData.total_stars}
          followers={githubData.followers}
          currentStreak={githubData.current_streak}
          longestStreak={githubData.longest_streak}
          weekly16={githubData.weekly_16}
          topLanguages={githubData.top_languages}
        />

        <PlayableSnake
          gridCells={githubData.grid_cells}
          gridWeeks={githubData.grid_weeks}
          maxDay={githubData.max_day}
          theme={theme}
        />
      </main>

      <ConnectFooter />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

export default App;
