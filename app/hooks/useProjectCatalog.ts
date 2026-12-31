import { useEffect, useMemo, useState } from "react";
import { projectsForCategory, resolveSelectedProject, type ProjectCategory } from "../data/project-hub";
import type { ProjectOverview } from "../data/project-schema";

const FEATURED_IDS = ["factorsbt", "lattice-terminal", "fundamental-ranking-lab"] as const;

/**
 * Shared project catalog state: category filter, keyword search, selection, and featured items.
 */
export function useProjectCatalog(projects: readonly ProjectOverview[], defaultExpanded = false) {
  const [ready, setReady] = useState(false);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasSwitchedProject, setHasSwitchedProject] = useState(false);

  const categoryProjects = useMemo(
    () => projectsForCategory(projects, category),
    [projects, category],
  );
  const visible = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (!normalizedQuery) return categoryProjects;
    return categoryProjects.filter(
      (p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        p.stack.some((tech) => tech.toLowerCase().includes(normalizedQuery)),
    );
  }, [categoryProjects, searchQuery]);

  const selected = resolveSelectedProject(visible, selectedId);
  const featuredProjects = useMemo(
    () =>
      FEATURED_IDS.map((id) => projects.find((p) => p.id === id)).filter(
        (p): p is ProjectOverview => Boolean(p),
      ),
    [projects],
  );

  useEffect(() => {
    setReady(true);
    const checkHash = () => {
      if (typeof window !== "undefined" && window.location.hash === "#projects") {
        setIsExpanded(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    window.addEventListener("popstate", checkHash);
    return () => {
      window.removeEventListener("hashchange", checkHash);
      window.removeEventListener("popstate", checkHash);
    };
  }, []);

  function selectProject(id: string) {
    if (id !== selected?.id) {
      setHasSwitchedProject(true);
    }
    setSelectedId(id);
  }

  function selectCategory(next: ProjectCategory) {
    const nextProjects = projectsForCategory(projects, next);
    const nextSelectedId = resolveSelectedProject(nextProjects, selected?.id ?? null)?.id ?? null;
    if (nextSelectedId !== selected?.id) {
      setHasSwitchedProject(true);
    }
    setSelectedId(nextSelectedId);
    setCategory(next);
  }

  return {
    ready,
    isExpanded,
    setIsExpanded,
    category,
    searchQuery,
    setSearchQuery,
    visible,
    selected,
    featuredProjects,
    hasSwitchedProject,
    selectProject,
    selectCategory,
  };
}
