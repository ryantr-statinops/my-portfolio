import { useEffect, useRef, useState } from "react";
import { CATEGORY_MAP } from "../../../../src/lib/constants";
import ProjectStatusBadge from "../../../components/shared/ProjectStatusBadge";
import { useCatalogSearchEffect } from "../../../context/CatalogIntentContext";
import type { ProjectCategory } from "../../../data/project-hub";
import type { ProjectOverview } from "../../../data/project-schema";
import { useProjectCatalog } from "../../../hooks/useProjectCatalog";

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
        className="animate-editorial-mask font-serif text-3xl font-medium tracking-tight text-foreground"
        style={{ animationDelay: `${baseDelayMs + 120}ms` }}
      >
        {project.title}
      </h3>
      <p
        className="animate-editorial-rise whitespace-pre-line text-[15px] leading-relaxed text-muted"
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
          className="inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-foreground px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-foreground/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          View repository <span aria-hidden="true">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

/**
 * Desktop ProjectHub: Featured hover/pin accordion + 2-column master-detail explorer.
 */
export default function DesktopProjectHub({ projects, defaultExpanded = false }: Props) {
  const listRef = useRef<HTMLElement>(null);
  const listInnerRef = useRef<HTMLUListElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [hoveredFeaturedId, setHoveredFeaturedId] = useState<string | null>(null);
  const [pinnedFeaturedId, setPinnedFeaturedId] = useState<string | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 0, visible: false });

  const {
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
  } = useProjectCatalog(projects, defaultExpanded);

  const activeFeaturedId = pinnedFeaturedId ?? hoveredFeaturedId;

  useCatalogSearchEffect(setIsExpanded, searchInputRef);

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
    if (!isExpanded || !ul) {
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

  return (
    <section id="projects" data-project-hub aria-labelledby="project-hub-title" className="relative w-full max-w-3xl mx-auto px-6 py-14 scroll-mt-20">
      <span id="intelligence-hub" aria-hidden="true" className="absolute left-0 top-0" />
      <div className="w-full space-y-8">
        <header className="space-y-2">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="project-hub-title" className="font-serif text-4xl font-medium tracking-tight text-foreground">
              Projects
            </h2>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{projects.length} Repositories</span>
          </div>
          <p className="text-[15px] text-muted leading-relaxed">
            Explore projects by domain, read the overview and browse the source repository.
          </p>
        </header>

        {featuredProjects.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Featured Work
              </h3>
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Hover or click to inspect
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
                      onBlur={(e) => {
                        if (!e.currentTarget.parentElement?.contains(e.relatedTarget)) {
                          setHoveredFeaturedId(null);
                        }
                      }}
                      onClick={() => {
                        setPinnedFeaturedId((prev) => (prev === project.id ? null : project.id));
                      }}
                      className="w-full flex items-center justify-between gap-4 py-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <h4 className="min-w-0 font-serif text-2xl font-medium tracking-tight text-foreground truncate">
                        {project.title}
                      </h4>

                      <div className="shrink-0 flex items-center gap-3">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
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
                          className={`h-3.5 w-3.5 text-muted transition-transform duration-[260ms] motion-reduce:transition-none group-hover:text-foreground ${
                            isOpen ? "rotate-90 text-foreground" : ""
                          }`}
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </div>
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pt-1 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <ProjectStatusBadge status={project.status} />
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isOpen ? 0 : -1}
                              className="inline-flex min-h-8 items-center gap-1.5 rounded-sm bg-foreground px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-foreground/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                              View repository <span aria-hidden="true">↗</span>
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </div>

                          <p className="text-[15px] text-muted leading-relaxed max-w-2xl">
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

        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                All Projects Archive
              </h3>
              <p className="text-[15px] text-muted">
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
                className="inline-flex min-h-9 items-center gap-2 rounded-sm border border-border bg-background px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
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
                  className={`transition-transform duration-[260ms] motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`}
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
                      ref={searchInputRef}
                      id="project-catalog-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter by title, tech stack, or keyword..."
                      className="min-h-10 w-full rounded-sm border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted focus:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </div>
                  <div role="group" aria-label="Project categories" className="flex flex-wrap gap-x-5 gap-y-2 border-b border-border">
                    {([['all', 'All'], ...Object.entries(CATEGORY_MAP)] as [ProjectCategory, string][]).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        data-project-category={id}
                        aria-pressed={category === id}
                        onClick={() => selectCategory(id)}
                        className={`shrink-0 whitespace-nowrap min-h-9 pb-2.5 -mb-px border-b-2 text-left font-sans text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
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
                    <p data-project-empty role="status" className="border-y border-border py-6 text-sm text-muted">
                      {projects.length === 0 ? "Projects are being prepared." : "No projects in this category yet."}
                    </p>
                  ) : (
                    <div className="grid min-w-0 items-start gap-6 grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
                      <nav
                        ref={listRef}
                        aria-label="Choose a project"
                        className="border-border pr-2 h-[min(420px,54svh)] overflow-y-auto overscroll-contain scrollbar-thin [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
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
                                    className={`w-full min-h-11 pl-3.5 pr-3 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                                      isCurrent ? "bg-surface/70" : "hover:bg-surface/40"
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
                        id="project-overview-panel"
                        aria-live="polite"
                        aria-atomic="true"
                        className="border-l border-border pl-7 scroll-mt-24 h-[min(420px,54svh)] overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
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
                  <div key={project.id} className="rounded-sm border border-border bg-background/85 p-6">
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
