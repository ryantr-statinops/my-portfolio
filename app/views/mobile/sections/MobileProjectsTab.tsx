import { CATEGORY_MAP } from "../../../../src/lib/constants";
import ProjectStatusBadge from "../../../components/shared/ProjectStatusBadge";
import type { ProjectCategory } from "../../../data/project-hub";
import type { ProjectOverview } from "../../../data/project-schema";
import { useProjectCatalog } from "../../../hooks/useProjectCatalog";

/**
 * Mobile Projects tab: 16px search bar, scrollable category chips, and tap-to-expand cards.
 */
export default function MobileProjectsTab({ projects }: { projects: readonly ProjectOverview[] }) {
  const {
    category,
    searchQuery,
    setSearchQuery,
    visible,
    selected,
    selectProject,
    selectCategory,
  } = useProjectCatalog(projects, true);

  return (
    <section id="projects" data-project-hub aria-labelledby="project-hub-title" className="px-4 pt-6 pb-8 space-y-5">
      <header className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="project-hub-title" className="font-serif text-3xl font-medium tracking-tight text-foreground">
            Projects
          </h2>
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            {visible.length}/{projects.length} Repos
          </span>
        </div>
        <p className="text-sm text-muted leading-relaxed">
          Filter by domain or keyword, then tap any project to read details.
        </p>
      </header>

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
          className="min-h-11 w-full rounded-sm border border-border bg-background px-3.5 py-2 text-base text-foreground placeholder:text-muted focus:border-foreground focus:outline-none"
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
            className={`shrink-0 whitespace-nowrap min-h-11 pb-2.5 -mb-px border-b-2 text-left font-sans text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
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
          {projects.length === 0 ? "Projects are being prepared." : "No projects match this filter."}
        </p>
      ) : (
        <ul className="space-y-3">
          {visible.map((project) => {
            const isSelected = selected?.id === project.id;
            return (
              <li
                key={project.id}
                className={`rounded-sm border transition-colors ${
                  isSelected ? "border-foreground bg-surface/60" : "border-border bg-background/80"
                }`}
              >
                <button
                  type="button"
                  data-project-select={project.id}
                  aria-expanded={isSelected}
                  onClick={() => selectProject(project.id)}
                  className="w-full min-h-12 flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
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

                {isSelected && (
                  <div data-project-overview className="border-t border-border px-4 py-4 space-y-3">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-muted">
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
                        className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-sm bg-foreground px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background"
                      >
                        View repository <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
