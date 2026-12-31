import type { MouseEvent } from "react";
import { Link } from "react-router";
import ThemeToggle from "../../components/shared/ThemeToggle";

type Props = {
  onNavigateToSection?: (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
};

/**
 * Desktop-only top navigation bar (viewports >= 768px).
 */
export default function DesktopNavbar({ onNavigateToSection }: Props) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors">
      <nav aria-label="Primary" className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-3.5">
        <Link
          to="/"
          className="inline-flex items-center font-serif text-2xl font-semibold uppercase tracking-[0.14em] text-foreground transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Ryan Tran — Home"
        >
          RT
        </Link>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-5 md:gap-7 text-[12px] md:text-[13px] font-medium uppercase tracking-[0.16em] text-muted">
            <Link
              to="/#projects"
              data-nav-section="projects"
              onClick={(e) => onNavigateToSection?.(e, "projects")}
              className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Projects
            </Link>
            <Link
              to="/#about-me"
              data-nav-section="about-me"
              onClick={(e) => onNavigateToSection?.(e, "about-me")}
              className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Experience
            </Link>
            <Link
              to="/#connect"
              data-nav-section="connect"
              onClick={(e) => onNavigateToSection?.(e, "connect")}
              className="transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Contact
            </Link>
          </div>

          <div className="h-4 w-[1px] bg-border/80" />

          <button
            type="button"
            aria-label="Search catalog"
            title="Search catalog"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
            onClick={() => {
              const expandBtn = document.querySelector<HTMLButtonElement>(
                'button[aria-controls="all-projects-explorer"][aria-expanded="false"]',
              );
              expandBtn?.click();
              const projectsSection = document.getElementById("projects");
              if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: "smooth" });
              }
              window.setTimeout(() => {
                document.getElementById("project-catalog-search")?.focus({ preventScroll: true });
              }, 220);
            }}
          >
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>

          <ThemeToggle
            id="navbar-theme-toggle"
            className="flex !min-h-0 h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          />
        </div>
      </nav>
    </header>
  );
}
