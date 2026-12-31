import { Link } from "react-router";
import { navigateToSection } from "../../../../src/lib/sectionNavigation";

const avatarUrl = `${import.meta.env.BASE_URL}images/avt.webp`;

/**
 * Mobile Hero section (< 768px): compact identity header, quick social links, and scroll CTAs.
 */
export default function MobileHeroSection() {
  return (
    <section id="main" className="relative w-full px-4 pt-8 pb-8 scroll-mt-16">
      <div className="space-y-6 animate-editorial-fade-in">
        <div className="flex items-center gap-4">
          <img
            src={avatarUrl}
            alt="Ryan Tran"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full border border-border/80 object-cover shadow-sm transition-transform duration-200 active:scale-95 motion-reduce:transition-none"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-serif text-xl font-semibold tracking-tight text-foreground">Ryan Tran</p>
              <svg role="img" aria-label="Verified" className="h-4 w-4 text-accent fill-accent shrink-0" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted font-medium mt-0.5">
              Quantitative Research - Financial Engineering
            </p>
            <div className="mt-1 -ml-2.5 flex items-center gap-1 text-muted">
              <a
                href="https://github.com/ryantr-statinops"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm transition-colors hover:text-foreground active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/ryan-tr/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm transition-colors hover:text-foreground active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="mailto:trankhang2856@gmail.com"
                aria-label="Email"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm transition-colors hover:text-foreground active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground leading-[1.08]">
            Explore, develop &amp;&nbsp;iterate.
          </h1>
          <p className="text-[15px] text-muted font-normal leading-relaxed">
            Uniting quantitative finance, backend engineering, and applied AI through systematic research and resilient systems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/#projects"
            onClick={(e) => {
              navigateToSection(e.nativeEvent, e.currentTarget, "projects");
              if (e.nativeEvent.defaultPrevented) e.preventDefault();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-foreground px-6 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-background transition-transform active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            VIEW PROJECTS
          </Link>
          <Link
            to="/#connect"
            onClick={(e) => {
              navigateToSection(e.nativeEvent, e.currentTarget, "connect");
              if (e.nativeEvent.defaultPrevented) e.preventDefault();
            }}
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border bg-background/80 px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition-transform active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            GET IN TOUCH →
          </Link>
        </div>
      </div>
    </section>
  );
}
