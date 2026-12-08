import { useEffect, useRef, useState } from "react";
import { CATEGORY_MAP } from "../../../src/lib/constants";
import { projectsForCategory, resolveSelectedProject, type ProjectCategory } from "../../data/project-hub";
import type { ProjectOverview } from "../../data/project-schema";

import ProjectStatusBadge from "../ProjectStatusBadge";

type Props = {
  projects: readonly ProjectOverview[];
  defaultExpanded?: boolean;
};

const LINE_SLIDE_DURATION_MS = 420;

function ProjectOverviewPanel({ project, baseDelayMs = 0 }: { project: ProjectOverview; baseDelayMs?: number }) {
  return (
    <article data-project-overview className="min-w-0 space-y-4 break-words">
      <div
        className="animate-editorial-rise flex flex-wrap items-center justify-between gap-3"
        style={{ animationDelay: `${baseDelayMs}ms` }}
      >
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-muted">{CATEGORY_MAP[project.category]}</p>
        <ProjectStatusBadge status={project.status} />
      </div>
      <h3
        className="animate-editorial-mask font-serif text-2xl sm:text-3xl font-medium tracking-tight text-foreground"
        style={{ animationDelay: `${baseDelayMs + 120}ms` }}
      >
        {project.title}
      </h3>
      <p
        className="animate-editorial-rise whitespace-pre-line text-sm sm:text-[15px] leading-relaxed text-muted"
        style={{ animationDelay: `${baseDelayMs + 260}ms` }}
      >
        {project.description}
      </p>
      {project.stack.length > 0 && (
        <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((technology, index) => (
            <li
              key={`${technology}-${index}`}
              className="animate-editorial-rise max-w-full rounded-sm border border-border bg-surface/60 px-2.5 py-0.5 font-sans text-[11px] text-muted transition-colors hover:border-foreground hover:text-foreground"
              style={{ animationDelay: `${baseDelayMs + 380 + Math.min(index, 7) * 55}ms` }}
            >
              {technology}
            </li>
          ))}
        </ul>
      )}
      <div className="animate-editorial-rise pt-2" style={{ animationDelay: `${baseDelayMs + 520}ms` }}>
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 sm:min-h-9 items-center gap-1.5 rounded-sm bg-foreground px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-foreground/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          View repository <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

const FEATURED_IDS = ["factorsbt", "lattice-terminal", "fundamental-ranking-lab"] as const;

export default function ProjectHub({ projects, defaultExpanded = false }: Props) {
  const listRef = useRef<HTMLElement>(null);
  const listInnerRef = useRef<HTMLUListElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hasSwitchedProject, setHasSwitchedProject] = useState(false);
  const [hoveredFeaturedId, setHoveredFeaturedId] = useState<string | null>(null);
  const [pinnedFeaturedId, setPinnedFeaturedId] = useState<string | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0, visible: false });
  const categoryProjects = projectsForCategory(projects, category);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visible = normalizedQuery
    ? categoryProjects.filter((p) =>
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        p.stack.some((tech) => tech.toLowerCase().includes(normalizedQuery)),
      )
    : categoryProjects;
  const selected = resolveSelectedProject(visible, selectedId);
  const featuredProjects = FEATURED_IDS.map((id) => projects.find((p) => p.id === id)).filter((p): p is ProjectOverview => Boolean(p));
  const activeFeaturedId = pinnedFeaturedId ?? hoveredFeaturedId;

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

  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!list || !button) return;
    const viewport = list.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    if (item.top < viewport.top) list.scrollTop -= viewport.top - item.top;
    else if (item.bottom > viewport.bottom) list.scrollTop += item.bottom - viewport.bottom;
  }, [ready, category, selected?.id]);

  useEffect(() => {
    const ul = listInnerRef.current;
    if (!ul) {
      setIndicatorStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    const syncIndicator = () => {
      const activeBtn = ul.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
      if (!activeBtn) {
        setIndicatorStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      setIndicatorStyle({
        top: activeBtn.offsetTop,
        height: activeBtn.offsetHeight,
        visible: true,
      });
    };

    syncIndicator();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(syncIndicator);
    observer.observe(ul);
    return () => observer.disconnect();
  }, [ready, isExpanded, category, selected?.id]);

  function selectProject(id: string) {
    if (id !== selected?.id) {
      setHasSwitchedProject(true);
    }
    setSelectedId(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      }));
    }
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

  return (
    <section id="projects" data-project-hub aria-labelledby="project-hub-title" className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14 scroll-mt-20">
      <span id="intelligence-hub" aria-hidden="true" className="absolute left-0 top-0" />
      <div className="w-full space-y-6 sm:space-y-8">
        <header className="space-y-2">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="project-hub-title" className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Projects
            </h2>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{projects.length} Repositories</span>
          </div>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
            Explore projects by domain, read the overview and browse the source repository.
          </p>
        </header>

        {/* Featured Work — Minimalist Editorial Index Accordion */}
        {featuredProjects.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Featured Work
              </h3>
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Hover or tap to inspect
              </span>
            </div>

            <div
              className="divide-y divide-border border-y border-border"
              onMouseLeave={() => setHoveredFeaturedId(null)}
            >
              {featuredProjects.map((project) => {
                const isOpen = activeFeaturedId === project.id;
                const isPinned = pinnedFeaturedId === project.id;

                return (
                  <article
                    key={project.id}
                    onMouseEnter={() => setHoveredFeaturedId(project.id)}
                    className="transition-colors duration-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onFocus={() => setHoveredFeaturedId(project.id)}
                      onBlur={() => setHoveredFeaturedId(null)}
                      onClick={() => {
                        setPinnedFeaturedId((prev) => (prev === project.id ? null : project.id));
                      }}
                      className="w-full flex items-center justify-between gap-4 py-3.5 sm:py-4 text-left group cursor-pointer"
                    >
                      <h4 className="min-w-0 font-serif text-xl sm:text-2xl font-medium tracking-tight text-foreground sm:truncate">
                        {project.title}
                      </h4>

                      <div className="shrink-0 flex items-center gap-3">
                        <span className="hidden sm:inline font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                          {CATEGORY_MAP[project.category]}
                        </span>
                        {isPinned && (
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-foreground" />
                        )}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={`h-3.5 w-3.5 text-muted transition-transform duration-[260ms] group-hover:text-foreground ${
                            isOpen ? "rotate-90 text-foreground" : ""
                          }`}
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </div>
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pt-1 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="sm:hidden font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                                {CATEGORY_MAP[project.category]}
                              </span>
                              <ProjectStatusBadge status={project.status} />
                            </div>
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isOpen ? 0 : -1}
                              className="inline-flex min-h-11 sm:min-h-8 items-center gap-1.5 rounded-sm bg-foreground px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-foreground/85"
                            >
                              View repository <span aria-hidden="true">↗</span>
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </div>

                          <p className="text-sm sm:text-[15px] text-muted leading-relaxed max-w-2xl">
                            {project.description}
                          </p>

                          {project.stack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-sm border border-border bg-surface/60 px-2 py-0.5 font-sans text-[11px] font-medium uppercase tracking-wider text-muted"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Project Catalog Archive & Explorer Header */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                All Projects Archive
              </h3>
              <p className="text-sm sm:text-[15px] text-muted">
                {isExpanded
                  ? `Exploring all ${projects.length} repositories across engineering domains`
                  : `Browse ${projects.length} repositories in software, data, and AI`}
              </p>
            </div>
            {ready && (
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls="all-projects-explorer"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="inline-flex min-h-11 sm:min-h-9 items-center gap-2 rounded-sm border border-border bg-background px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 cursor-pointer"
              >
                <span>{isExpanded ? "Collapse Archive" : `View All Projects (${projects.length})`}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-[260ms] ${isExpanded ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            )}
          </div>

          {ready && (
            <div
              id="all-projects-explorer"
              aria-hidden={!isExpanded}
              inert={!isExpanded}
              className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out ${
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-6 pt-2">
              <div className="relative">
                <label htmlFor="project-catalog-search" className="sr-only">
                  Search projects by title, stack, or description
                </label>
                <input
                  id="project-catalog-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title, tech stack, or keyword..."
                  className="min-h-11 w-full rounded-sm border border-border bg-background px-3.5 py-2 text-base sm:text-sm text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
                />
              </div>
              <div role="group" aria-label="Project categories" className="flex flex-nowrap overflow-x-auto sm:flex-wrap sm:overflow-visible gap-x-5 gap-y-2 border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {([['all', 'All'], ...Object.entries(CATEGORY_MAP)] as [ProjectCategory, string][]).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    data-project-category={id}
                    aria-pressed={category === id}
                    onClick={() => selectCategory(id)}
                    className={`shrink-0 whitespace-nowrap min-h-11 sm:min-h-9 pb-2.5 -mb-px border-b-2 text-left font-sans text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      category === id
                        ? "border-foreground text-foreground font-semibold"
                        : "border-transparent text-muted hover:text-foreground font-medium"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {visible.length === 0 ? (
                <p
                  data-project-empty
                  role="status"
                  className="border-y border-border py-6 text-sm text-muted"
                >
                  {projects.length === 0 ? "Projects are being prepared." : "No projects in this category yet."}
                </p>
              ) : (
                <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                  <nav
                    ref={listRef}
                    aria-label="Choose a project"
                    className="border-b lg:border-b-0 border-border pr-2 max-h-[min(280px,42svh)] lg:h-[min(420px,54svh)] lg:max-h-none overflow-y-auto overscroll-contain scrollbar-thin [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
                  >
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 z-10 w-0.5 bg-foreground transition-[transform,height,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                        style={{
                          transform: `translateY(${indicatorStyle.top}px)`,
                          height: `${indicatorStyle.height}px`,
                          opacity: indicatorStyle.visible ? 1 : 0,
                        }}
                      />
                      <ul ref={listInnerRef} className="divide-y divide-border">
                      {visible.map((project) => {
                        const isCurrent = selected?.id === project.id;
                        return (
                          <li key={project.id}>
                            <button
                              type="button"
                              data-project-select={project.id}
                              aria-pressed={isCurrent}
                              aria-controls="project-overview-panel"
                              onClick={() => selectProject(project.id)}
                              className={`w-full min-h-11 pl-3.5 pr-3 py-3 text-left transition-colors cursor-pointer ${
                                isCurrent
                                  ? "bg-surface/70"
                                  : "hover:bg-surface/40"
                              }`}
                            >
                              <span data-project-title className="block text-sm font-medium text-foreground">
                                {project.title}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                      </ul>
                    </div>
                  </nav>
                  <div
                    ref={panelRef}
                    id="project-overview-panel"
                    aria-live="polite"
                    aria-atomic="true"
                    className="lg:border-l border-border lg:pl-7 scroll-mt-24 lg:h-[min(420px,54svh)] lg:overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
                  >
                    {selected && (
                      <ProjectOverviewPanel
                        key={selected.id}
                        project={selected}
                        baseDelayMs={hasSwitchedProject ? LINE_SLIDE_DURATION_MS : 0}
                      />
                    )}
                  </div>
                </div>
              )}
                </div>
              </div>
            </div>
          )}

          {!ready && (
            visible.length === 0 ? (
              <p
                data-project-empty
                role="status"
                className="rounded-sm border border-border bg-surface/50 p-6 text-sm text-muted"
              >
                {projects.length === 0 ? "Projects are being prepared." : "No projects in this category yet."}
              </p>
            ) : (
              <div data-project-fallback className="space-y-4">
                {visible.map((project) => (
                  <div key={project.id} className="rounded-sm border border-border bg-background/85 p-5 sm:p-6">
                    <ProjectOverviewPanel project={project} />
                  </div>
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
