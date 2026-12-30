import { useState } from "react";
import { CATEGORY_MAP } from "../../../../src/lib/constants";
import ProjectStatusBadge from "../../../components/shared/ProjectStatusBadge";
import { aboutContacts } from "../../../data/about";
import type { ProjectOverview } from "../../../data/project-schema";
import { useProjectCatalog } from "../../../hooks/useProjectCatalog";
import { useMobileTab } from "../MobileTabContext";

const avatarUrl = `${import.meta.env.BASE_URL}images/avt.webp`;

/**
 * Mobile Home tab: Hero, Active Status, and Featured Work tap-accordion.
 */
export default function MobileHomeTab({ projects }: { projects: readonly ProjectOverview[] }) {
  const { setActiveTab } = useMobileTab();
  const { featuredProjects } = useProjectCatalog(projects);
  const [openFeaturedId, setOpenFeaturedId] = useState<string | null>(
    featuredProjects[0]?.id ?? null,
  );

  return (
    <div className="px-4 pt-6 pb-8 space-y-8">
      {/* Hero */}
      <section id="main" className="space-y-5">
        <div className="flex items-center gap-4">
          <img
            src={avatarUrl}
            alt="Ryan Tran"
            className="h-16 w-16 rounded-full border border-border/80 object-cover shadow-sm"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="font-serif text-xl font-semibold tracking-tight text-foreground">Ryan Tran</h2>
              <svg aria-label="Verified" className="h-4 w-4 text-accent fill-accent shrink-0" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted font-medium mt-0.5">
              Quantitative Research · Financial Engineering
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground leading-[1.08]">
            Explore, develop &amp;&nbsp;iterate.
          </h1>
          <p className="text-[15px] text-muted leading-relaxed">
            Uniting quantitative finance, backend engineering, and applied AI through systematic research and resilient systems.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-foreground px-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background active:scale-[0.99] cursor-pointer"
          >
            View Projects
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("connect")}
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border bg-background/80 px-4 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground active:scale-[0.99] cursor-pointer"
          >
            Get in Touch →
          </button>
        </div>
      </section>

      {/* Active Status */}
      <article data-about-contact className="info-box p-4 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-foreground font-semibold">
            Active Status
          </span>
        </div>
        <h3 className="font-serif text-xl font-medium tracking-tight text-foreground">Open to work</h3>
        <p className="text-sm text-muted leading-relaxed">
          Open to internship and entry-level opportunities in quantitative research, backend engineering, and applied AI.
        </p>
        <ul className="flex flex-wrap gap-2 pt-1">
          {aboutContacts.map((contact) => (
            <li key={contact.href} className="min-w-0 max-w-full">
              <a
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-border bg-surface/50 px-3 py-1.5 text-xs text-muted hover:text-foreground"
              >
                <span className="break-all">{contact.label}</span>
                {contact.external && <span aria-hidden="true">↗</span>}
              </a>
            </li>
          ))}
        </ul>
      </article>

      {/* Featured Work */}
      {featuredProjects.length > 0 && (
        <section aria-labelledby="mobile-featured-title" className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="mobile-featured-title" className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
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
                    className="w-full min-h-12 flex items-center justify-between gap-3 py-3 text-left cursor-pointer"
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
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${isOpen ? "rotate-90 text-foreground" : ""}`}
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </button>

                  {isOpen && (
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
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-sm bg-foreground px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-background"
                        >
                          View repo <span aria-hidden="true">↗</span>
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
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
