import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    company: "MINI HIPPO",
    role: "Business Tools Developer",
    period: "Sep 2025 – Feb 2026",
    highlights: [
      "Architected custom CRM system on Google Sheets and Apps Script.",
      "Managed sales and operations pipeline for an 8-member team.",
      "Developed and managed sales dashboards, heatmaps, and commission tracking.",
      "Automated reporting workflows and data collection in Google Sheets.",
    ],
  },
  {
    company: "Ho Chi Minh City Statistics Office",
    role: "Statistical Survey Assistant",
    period: "Jan 2026 – May 2026",
    highlights: [
      "Conducted statistical data collection across municipal sectors.",
      "Assisted survey execution, sampling checks, and data handling.",
      "Processed and analyzed structured statistical databases.",
      "Analyzed and verified financial statement data reports.",
    ],
  },
];

const organizations = [
  {
    name: "HUB Network",
    role: "Startup Growth / HR",
    period: "Feb 2025 – May 2026",
  },
  {
    name: "Ton Duc Thang University Startup Club",
    role: "Member / Contributor",
    period: "Active",
  },
];

const focusAreas = [
  {
    title: "Backend Engineering",
    description: "APIs & robust distributed system architecture",
    tags: ["Python", "FastAPI", "Go", "Traefik", "REST", "System Design"],
  },
  {
    title: "Data Engineering",
    description: "Scalable data pipelines & database infrastructure",
    tags: ["PostgreSQL", "Data Pipelines", "Databases", "ETL", "Supabase"],
  },
  {
    title: "AI Infrastructure",
    description: "Harnesses, model orchestration & autonomous agents",
    tags: ["MCP", "AI Agents", "Model Routing", "Harnesses", "Dev Tooling"],
  },
  {
    title: "Infrastructure",
    description: "Containerization, networking & service orchestration",
    tags: ["Linux", "Docker", "Networking", "Service Orchestration", "CI/CD"],
  },
  {
    title: "Quantitative Analytics",
    description: "Statistical modeling & data-driven algorithmic research",
    tags: ["Statistical Modeling", "Quant Research", "Data Analysis", "Python"],
  },
  {
    title: "Statistics → Engineering",
    description: "Applying rigorous mathematical thinking to software",
    tags: ["Mathematical Statistics", "Probability", "Algorithms", "Optimization"],
  },
];

const contacts = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ryan-tr/", external: true },
  { label: "GitHub", href: "https://github.com/ryantr-statinops", external: true },
  { label: "trankhang2856@gmail.com", href: "mailto:trankhang2856@gmail.com", external: false },
  { label: "0987 357 707", href: "tel:+84987357707", external: false },
];

export default function AboutMe() {
  const focusContainerRef = useRef<HTMLDivElement>(null);
  const [hoveredFocus, setHoveredFocus] = useState<string | null>(null);
  const [pinnedFocus, setPinnedFocus] = useState<string | null>(null);
  const [isTouchPaused, setIsTouchPaused] = useState(false);
  const [lastFocusTitle, setLastFocusTitle] = useState<string | null>(null);

  const activeFocusTitle = pinnedFocus ?? hoveredFocus;
  const activeFocus = focusAreas.find((area) => area.title === activeFocusTitle) ?? null;
  const displayedFocusTitle = activeFocusTitle ?? lastFocusTitle;
  const displayedFocus = focusAreas.find((area) => area.title === displayedFocusTitle) ?? null;
  const isDrawerOpen = Boolean(activeFocus);
  const isMarqueePaused = Boolean(hoveredFocus || pinnedFocus || isTouchPaused);

  useEffect(() => {
    if (!pinnedFocus) return;
    const handleOutsidePointer = (event: PointerEvent) => {
      if (focusContainerRef.current && !focusContainerRef.current.contains(event.target as Node)) {
        setPinnedFocus(null);
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [pinnedFocus]);

  const activateHover = (title: string) => {
    setHoveredFocus(title);
    setLastFocusTitle(title);
  };

  const handleTogglePin = (title: string) => {
    setLastFocusTitle(title);
    setPinnedFocus((prev) => (prev === title ? null : title));
  };

  return (
    <section id="about-me" aria-labelledby="about-me-title" className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="w-full space-y-12">
        {/* Active Status & Contact Card */}
        <article data-about-contact className="info-box p-5 space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-foreground font-semibold">Active Status</span>
          </div>
          <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">Open to work</h3>
          <p className="text-sm sm:text-[15px] text-muted leading-relaxed">
            Open to internship and entry-level opportunities in quantitative research, backend engineering, and applied AI.
          </p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {contacts.map((contact) => (
              <li key={contact.href} className="min-w-0 max-w-full">
                <a
                  href={contact.href}
                  target={contact.external ? "_blank" : undefined}
                  rel={contact.external ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-sm border border-border bg-surface/50 px-3.5 py-1.5 text-xs text-muted hover:text-foreground hover:border-foreground transition-colors"
                >
                  <span className="break-all">{contact.label}</span>
                  {contact.external && (
                    <>
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </article>

        {/* Section Header: Experience */}
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="about-me-title" className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              Experience
            </h2>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">2024–Present</span>
          </div>
          <p className="text-sm sm:text-[15px] font-medium text-muted">
            <span className="text-foreground font-semibold">Statistics Student</span> · <span className="text-foreground/85 font-medium">Data · AI · Software</span>
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.company} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 text-sm">
              <div className="w-32 sm:w-36 shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{exp.period}</div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <h3 className="text-sm font-semibold text-foreground">{exp.company}</h3>
                <div className="text-xs font-medium text-muted">{exp.role}</div>
                <ul className="space-y-1 pt-1 text-sm sm:text-[15px] text-muted leading-relaxed list-disc list-inside">
                  {exp.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Education Timeline */}
        <div className="space-y-4">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Education
            </h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Undergraduate</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-sm">
            <div className="w-32 sm:w-36 shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">2024–Present</div>
            <div className="min-w-0 flex-1 space-y-1">
              <h4 className="text-sm font-semibold text-foreground">BSc in Statistics</h4>
              <p className="text-xs text-muted">
                Ton Duc Thang University<br />Faculty of Mathematics &amp; Statistics · 2024–Present
              </p>
              <p className="text-sm sm:text-[15px] text-muted leading-relaxed pt-1">
                Curriculum focused on mathematical statistics, probability theory, computational analytics, and data-driven systems.
              </p>
            </div>
          </div>
        </div>

        {/* Organizations Section */}
        <div className="space-y-4" aria-labelledby="organizations-title">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="organizations-title" className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Organizations
            </h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Community &amp; Involvement</span>
          </div>
          <div className="space-y-4">
            {organizations.map((org) => (
              <div key={org.name} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-sm">
                <div className="w-32 sm:w-36 shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{org.period}</div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <h4 className="text-sm font-semibold text-foreground">{org.name}</h4>
                  <p className="text-xs text-muted">{org.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Focus Minimalist Marquee & Inspect Drawer */}
        <div className="space-y-4" aria-labelledby="current-focus-title">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="current-focus-title" className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Current Focus
            </h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Hover or tap to inspect
            </span>
          </div>

          <div
            ref={focusContainerRef}
            className="space-y-3"
            onMouseLeave={() => setHoveredFocus(null)}
            onTouchStart={() => setIsTouchPaused(true)}
            onTouchEnd={() => setIsTouchPaused(false)}
            onTouchCancel={() => setIsTouchPaused(false)}
          >
            <div
              data-focus-grid
              className="relative overflow-hidden py-2"
              style={{
                maskImage: "linear-gradient(to right, transparent, black 2rem, black calc(100% - 2rem), transparent)",
                WebkitMaskImage: "linear-gradient(to right, transparent, black 2rem, black calc(100% - 2rem), transparent)",
              }}
            >
            <div className={`animate-focus-marquee items-center gap-3 pr-3 ${isMarqueePaused ? "focus-marquee-paused" : ""}`}>
              {[...focusAreas, ...focusAreas].map((area, idx) => {
                const isPrimary = idx < focusAreas.length;
                const isActive = activeFocusTitle === area.title;
                const isPinned = pinnedFocus === area.title;

                return (
                  <button
                    key={`${area.title}-${idx}`}
                    type="button"
                    {...(isPrimary ? { "data-focus-card": true } : { "aria-hidden": true, tabIndex: -1 })}
                    aria-expanded={isPrimary ? isActive : undefined}
                    onMouseEnter={() => activateHover(area.title)}
                    onFocus={() => {
                      if (isPrimary) activateHover(area.title);
                    }}
                    onBlur={() => {
                      if (isPrimary) setHoveredFocus(null);
                    }}
                    onClick={() => handleTogglePin(area.title)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-left transition-all duration-[260ms] select-none cursor-pointer ${
                      isPrimary ? "" : "hidden motion-safe:inline-flex"
                    } ${
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background/80 text-foreground hover:border-foreground hover:bg-surface"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={`h-3 w-3 shrink-0 transition-transform duration-[260ms] ${isActive ? "rotate-90" : ""}`}
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                    {isPrimary ? (
                      <h4 className={`text-sm font-medium tracking-tight ${isActive ? "text-background" : "text-foreground"}`}>
                        {area.title}
                      </h4>
                    ) : (
                      <span className={`text-sm font-medium tracking-tight ${isActive ? "text-background" : "text-foreground"}`}>
                        {area.title}
                      </span>
                    )}
                    {isPinned && (
                      <span aria-hidden="true" className="ml-0.5 h-1.5 w-1.5 rounded-full bg-background/80" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Smoothly Revealed Focus Details */}
          <div
            aria-hidden={!isDrawerOpen}
            onTransitionEnd={(e) => {
              if (!isDrawerOpen && e.propertyName === "grid-template-rows") {
                setLastFocusTitle(null);
              }
            }}
            className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-out ${
              isDrawerOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden">
              {displayedFocus && (
                <article
                  key={displayedFocus.title}
                  className="animate-editorial-fade-in rounded-sm border border-border bg-surface/50 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5 shrink-0 rotate-90 text-foreground"
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                        <h5 className="font-serif text-lg sm:text-xl font-medium tracking-tight text-foreground">
                          {displayedFocus.title}
                        </h5>
                      </div>
                      <p className="text-sm sm:text-[15px] text-muted leading-relaxed pl-3.5">
                        {displayedFocus.description}
                      </p>
                    </div>
                    {pinnedFocus && (
                      <button
                        type="button"
                        onClick={() => setPinnedFocus(null)}
                        aria-label={`Close ${displayedFocus.title} details`}
                        className="shrink-0 inline-flex min-h-9 items-center rounded-sm border border-border px-3 font-sans text-[11px] uppercase tracking-wider text-muted hover:border-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        Close
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pl-3.5">
                    {displayedFocus.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-sm border border-border bg-background/80 px-2.5 py-0.5 font-sans text-[11px] font-medium uppercase tracking-wider text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              )}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
