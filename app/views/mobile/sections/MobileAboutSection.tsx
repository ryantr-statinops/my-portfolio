import { useState } from "react";
import { aboutContacts, education, experiences, focusAreas, organizations } from "../../../data/about";

/**
 * Mobile About section (< 768px): full-scroll profile with smooth animated Current Focus drawer.
 */
export default function MobileAboutSection() {
  const [selectedFocusTitle, setSelectedFocusTitle] = useState<string | null>(null);
  const [lastFocusTitle, setLastFocusTitle] = useState<string | null>(null);

  const activeFocus = focusAreas.find((area) => area.title === selectedFocusTitle) ?? null;
  const displayedFocus = focusAreas.find((area) => area.title === (selectedFocusTitle ?? lastFocusTitle)) ?? null;
  const isDrawerOpen = Boolean(activeFocus);

  const toggleFocus = (title: string) => {
    setLastFocusTitle(title);
    setSelectedFocusTitle((prev) => (prev === title ? null : title));
  };

  return (
    <section id="about-me" aria-labelledby="about-me-title" className="relative w-full px-4 py-10 scroll-mt-16">
      <div className="space-y-10 reveal">
        <article data-about-contact className="info-box p-4 space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse motion-reduce:animate-none" />
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-foreground font-semibold">
              Active Status
            </span>
          </div>
          <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">Open to work</h3>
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
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-border bg-surface/50 px-3.5 py-1.5 text-xs text-muted transition-all hover:text-foreground active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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

        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="about-me-title" className="font-serif text-3xl font-medium tracking-tight text-foreground">
              Experience
            </h2>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">2024–Present</span>
          </div>
          <p className="text-sm font-medium text-muted">
            <span className="text-foreground font-semibold">Statistics Student</span> · <span className="text-foreground/85 font-medium">Data · AI · Software</span>
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.company} className="space-y-1.5 text-sm border-l-2 border-border pl-3.5">
              <div className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{exp.period}</div>
              <h3 className="text-sm font-semibold text-foreground">{exp.company}</h3>
              <div className="text-xs font-medium text-muted">{exp.role}</div>
              <ul className="space-y-1 pt-1 text-sm text-muted leading-relaxed list-disc list-inside">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">Education</h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{education.level}</span>
          </div>
          <div className="space-y-1 text-sm border-l-2 border-border pl-3.5">
            <div className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{education.period}</div>
            <h4 className="text-sm font-semibold text-foreground">{education.degree}</h4>
            <p className="text-xs text-muted">
              {education.institution}<br />{education.faculty} · {education.period}
            </p>
          </div>
        </div>

        <div className="space-y-3" aria-labelledby="organizations-title">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="organizations-title" className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Organizations
            </h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Community</span>
          </div>
          <div className="space-y-4">
            {organizations.map((org) => (
              <div key={org.name} className="space-y-0.5 text-sm border-l-2 border-border pl-3.5">
                <div className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{org.period}</div>
                <h4 className="text-sm font-semibold text-foreground">{org.name}</h4>
                <p className="text-xs text-muted">{org.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3" aria-labelledby="current-focus-title">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="current-focus-title" className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Current Focus
            </h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Tap to inspect</span>
          </div>

          <div data-focus-grid className="flex flex-wrap gap-2">
            {focusAreas.map((area) => {
              const isActive = selectedFocusTitle === area.title;
              return (
                <button
                  key={area.title}
                  type="button"
                  data-focus-card
                  aria-expanded={isActive}
                  onClick={() => toggleFocus(area.title)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-sm border px-3.5 py-2 text-left transition-all duration-200 active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer ${
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background/80 text-foreground"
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
                    className={`h-3 w-3 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${isActive ? "rotate-90" : ""}`}
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                  <h4 className={`text-sm font-medium tracking-tight ${isActive ? "text-background" : "text-foreground"}`}>
                    {area.title}
                  </h4>
                </button>
              );
            })}
          </div>

          <div
            aria-hidden={!isDrawerOpen}
            onTransitionEnd={(e) => {
              if (!isDrawerOpen && e.propertyName === "grid-template-rows") {
                setLastFocusTitle(null);
              }
            }}
            className={`grid transition-[grid-template-rows,opacity] duration-[360ms] ease-out motion-reduce:transition-none ${
              isDrawerOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
            }`}
          >
            <div className="overflow-hidden">
              {displayedFocus && (
                <article
                  key={displayedFocus.title}
                  className="animate-editorial-fade-in rounded-sm border border-border bg-surface/50 p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h5 className="font-serif text-lg font-medium tracking-tight text-foreground">
                        {displayedFocus.title}
                      </h5>
                      <p className="text-sm text-muted leading-relaxed">{displayedFocus.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedFocusTitle(null)}
                      aria-label={`Close ${displayedFocus.title} details`}
                      className="shrink-0 inline-flex min-h-11 items-center rounded-sm border border-border px-3 font-sans text-[11px] uppercase tracking-wider text-muted active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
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
    </section>
  );
}
