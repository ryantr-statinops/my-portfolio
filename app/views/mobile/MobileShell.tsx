import { useEffect, type MouseEvent, type ReactNode } from "react";
import { Link, useLocation } from "react-router";
import { navigateToSection } from "../../../src/lib/sectionNavigation";
import ThemeToggle from "../../components/shared/ThemeToggle";

/**
 * Mobile application shell (< 768px): compact sticky header with quick-jump links,
 * full-scroll main container, and IntersectionObserver for .reveal animations.
 */
export default function MobileShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [location.pathname]);

  function navigateToHomeSection(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    navigateToSection(event.nativeEvent, event.currentTarget, sectionId);
    if (event.nativeEvent.defaultPrevented) event.preventDefault();
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-2 top-2 z-[60] rounded-full bg-foreground px-3 py-1 text-background focus:not-sr-only"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors">
        <nav aria-label="Primary" className="mx-auto flex w-full items-center justify-between gap-1.5 px-3 sm:px-4 py-2.5">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}
            className="inline-flex min-h-11 items-center font-serif text-lg font-semibold uppercase tracking-[0.12em] text-foreground transition-opacity hover:opacity-70"
            aria-label="Ryan Tran — Home"
          >
            RT
          </Link>

          <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.08em] text-muted">
            <Link
              to="/#projects"
              onClick={(e) => navigateToHomeSection(e, "projects")}
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              Projects
            </Link>
            <Link
              to="/#about-me"
              onClick={(e) => navigateToHomeSection(e, "about-me")}
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              to="/#connect"
              onClick={(e) => navigateToHomeSection(e, "connect")}
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground"
            >
              Connect
            </Link>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Search catalog"
              title="Search catalog"
              onClick={() => {
                const expandBtn = document.querySelector<HTMLButtonElement>(
                  'button[aria-controls="all-projects-explorer"][aria-expanded="false"]',
                );
                expandBtn?.click();
                const projectsSection = document.getElementById("projects");
                if (projectsSection) {
                  projectsSection.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
                  });
                }
                window.setTimeout(() => {
                  document.getElementById("project-catalog-search")?.focus({ preventScroll: true });
                }, 260);
              }}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-transform active:scale-95"
            >
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <ThemeToggle
              id="navbar-theme-toggle"
              className="flex !min-h-0 h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-transform active:scale-95"
            />
          </div>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1} className={isHomePage ? "relative z-10" : undefined}>
        {children}
      </main>
    </>
  );
}
