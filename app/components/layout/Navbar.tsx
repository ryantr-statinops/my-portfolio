import type { MouseEvent, RefObject } from "react";
import { Link } from "react-router";
import ThemeToggle from "../shared/ThemeToggle";

type Props = {
  onOpenMenu: () => void;
  onNavigateToSection?: (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
  menuOpen: boolean;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
};

export default function Navbar({ onOpenMenu, onNavigateToSection, menuOpen, menuButtonRef }: Props) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors">
      <nav aria-label="Primary" className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5">
        {/* Left: Brand + Editorial Menu Button */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/"
            className="inline-flex min-h-11 min-w-11 sm:min-h-0 sm:min-w-0 items-center font-serif text-xl font-semibold uppercase tracking-[0.14em] text-foreground transition-opacity hover:opacity-70 sm:text-2xl"
            aria-label="Ryan Tran — Home"
          >
            RT
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={onOpenMenu}
            data-mobile-open
            aria-label="Open menu"
            aria-controls="mobile-nav-overlay"
            aria-expanded={menuOpen}
            className="group -ml-2 flex min-h-11 cursor-pointer items-center gap-2 px-2 text-xs font-medium tracking-wide text-foreground transition-opacity hover:opacity-70 sm:hidden"
          >
            <div className="flex w-5 flex-col gap-[5px]">
              <span className="block h-[1.5px] w-full bg-foreground transition-transform group-hover:translate-x-0.5" />
              <span className="block h-[1.5px] w-3.5 bg-foreground transition-transform group-hover:translate-x-1" />
            </div>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em]">Menu</span>
          </button>
        </div>

        {/* Center/Right: Inline Navigation Links & Controls */}
        <div className="flex items-center gap-2.5 sm:gap-6">
          <div className="hidden items-center gap-5 text-[12px] font-medium uppercase tracking-[0.16em] text-muted sm:flex md:gap-7 md:text-[13px]">
            <Link
              to="/#projects"
              data-nav-section="projects"
              onClick={(e) => onNavigateToSection?.(e, "projects")}
              className="transition-colors hover:text-foreground"
            >
              Projects
            </Link>
            <Link
              to="/#about-me"
              data-nav-section="about-me"
              onClick={(e) => onNavigateToSection?.(e, "about-me")}
              className="transition-colors hover:text-foreground"
            >
              Experience
            </Link>
            <Link
              to="/#connect"
              data-nav-section="connect"
              onClick={(e) => onNavigateToSection?.(e, "connect")}
              className="transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </div>

          <div className="hidden h-4 w-[1px] bg-border/80 sm:block" />
          <button
            type="button"
            aria-label="Search catalog"
            title="Search catalog"
            className="flex h-11 w-11 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95"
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
            className="flex !min-h-0 h-11 w-11 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95"
          />
        </div>
      </nav>
    </header>
  );
}
