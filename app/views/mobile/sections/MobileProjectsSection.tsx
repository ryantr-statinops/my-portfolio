import { useRef, useState } from "react";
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

/**
 * Mobile Projects section (< 768px): smooth animated Featured Work accordion
 * and collapsible Archive with 16px search + animated project cards.
 */
export default function MobileProjectsSection({ projects, defaultExpanded = false }: Props) {
  const [openFeaturedId, setOpenFeaturedId] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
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
    selectProject,
    selectCategory,
  } = useProjectCatalog(projects, defaultExpanded);

  useCatalogSearchEffect(setIsExpanded, searchInputRef);

  return (
    <section id="projects" data-project-hub aria-labelledby="project-hub-title" className="relative w-full px-4 py-10 scroll-mt-16">
      <span id="intelligence-hub" aria-hidden="true" className="absolute left-0 top-0" />
      <div className="space-y-6 reveal">
        <header className="space-y-2">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="project-hub-title" className="font-serif text-3xl font-medium tracking-tight text-foreground">
              Projects
            </h2>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              {projects.length} Repositories
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed">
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
                Tap to inspect
              </span>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {featuredProjects.map((project) => {
                const isOpen = openFeaturedId === project.id;
                return (
                  <article key={project.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFeaturedId((prev) => (prev === project.id ? null : project.id))}
                      className="w-full min-h-12 flex items-center justify-between gap-3 py-3.5 text-left transition-transform active:scale-[0.99] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                    >
                      <h4 className="min-w-0 font-serif text-xl font-medium tracking-tight text-foreground">
                        {project.title}
                      </h4>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-90 text-foreground" : ""
                        }`}
                      >
                        <path d="M9 6l6 6-6 6" />
                      </svg>
                    </button>

                    <div
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-[360ms] ease-out motion-reduce:transition-none ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-4 pt-1 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                                {CATEGORY_MAP[project.category]}
                              </span>
                              <ProjectStatusBadge status={project.status} />
                            </div>
                            <a
                              href={project.links.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              tabIndex={isOpen ? 0 : -1}
                              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm bg-foreground px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-transform active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                              View repository <span aria-hidden="true">↗</span>
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </div>

                          <p className="text-sm text-muted leading-relaxed">{project.description}</p>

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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
                All Projects Archive
              </h3>
              <p className="text-sm text-muted">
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
                className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border bg-background px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground transition-all active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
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
                  className={`transition-transform duration-300 motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`}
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
              className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out motion-reduce:transition-none ${
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
              }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-4 pt-2">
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
                      className="min-h-11 w-full rounded-sm border border-border bg-background px-3.5 py-2 text-base text-foreground placeholder:text-muted focus:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </div>

                  <div
                    role="group"
                    aria-label="Project categories"
                    className="flex flex-nowrap overflow-x-auto gap-x-4 border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {([["all", "All"], ...Object.entries(CATEGORY_MAP)] as [ProjectCategory, string][]).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        data-project-category={id}
                        aria-pressed={category === id}
                        onClick={() => selectCategory(id)}
                        className={`shrink-0 whitespace-nowrap min-h-11 pb-2.5 -mb-px border-b-2 text-left font-sans text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          category === id
                            ? "border-foreground text-foreground font-semibold"
                            : "border-transparent text-muted font-medium"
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
                    <ul className="space-y-3">
                      {visible.map((project) => {
                        const isSelected = selected?.id === project.id;
                        return (
                          <li
                            key={project.id}
                            className={`rounded-sm border transition-colors duration-200 ${
                              isSelected ? "border-foreground bg-surface/60" : "border-border bg-background/80"
                            }`}
                          >
                            <button
                              type="button"
                              data-project-select={project.id}
                              aria-pressed={isSelected}
                              aria-expanded={isSelected}
                              onClick={() => selectProject(project.id)}
                              className="w-full min-h-12 flex items-center justify-between gap-3 px-4 py-3 text-left transition-transform active:scale-[0.99] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                            >
                              <div className="min-w-0 space-y-0.5">
                                <span data-project-title className="block font-serif text-xl font-medium text-foreground">
                                  {project.title}
                                </span>
                                <span className="block font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                                  {CATEGORY_MAP[project.category]}
                                </span>
                              </div>
                              <ProjectStatusBadge status={project.status} />
                            </button>

                            <div
                              aria-hidden={!isSelected}
                              className={`grid transition-[grid-template-rows,opacity] duration-[360ms] ease-out motion-reduce:transition-none ${
                                isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div
                                  data-project-overview={isSelected ? true : undefined}
                                  className="border-t border-border px-4 py-4 space-y-3"
                                >
                                  <p className="animate-editorial-rise whitespace-pre-line text-sm leading-relaxed text-muted">
                                    {project.description}
                                  </p>
                                  {project.stack.length > 0 && (
                                    <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
                                      {project.stack.map((tech, idx) => (
                                        <li
                                          key={`${tech}-${idx}`}
                                          className="rounded-sm border border-border bg-background/80 px-2.5 py-0.5 font-sans text-[11px] text-muted"
                                        >
                                          {tech}
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                  <div className="pt-1">
                                    <a
                                      href={project.links.github}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      tabIndex={isSelected ? 0 : -1}
                                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-sm bg-foreground px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-transform active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                    >
                                      View repository <span aria-hidden="true">↗</span>
                                      <span className="sr-only"> (opens in a new tab)</span>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
