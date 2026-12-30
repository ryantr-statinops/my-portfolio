import { useState } from "react";
import Technologies from "../../../components/sections/Technologies";
import { experiences, focusAreas, organizations } from "../../../data/about";

/**
 * Mobile About tab: Experience, Education, Organizations, Current Focus (tap chips), and Tech.
 */
export default function MobileAboutTab() {
  const [selectedFocusTitle, setSelectedFocusTitle] = useState<string | null>(focusAreas[0].title);
  const selectedFocus = focusAreas.find((area) => area.title === selectedFocusTitle) ?? null;

  return (
    <div className="pt-6 pb-8 space-y-10">
      <section id="about-me" aria-labelledby="about-me-title" className="px-4 space-y-8">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="about-me-title" className="font-serif text-3xl font-medium tracking-tight text-foreground">
              Experience
            </h2>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">2024–Present</span>
          </div>
          <p className="text-sm font-medium text-muted">
            <span className="text-foreground font-semibold">Statistics Student</span> · Data · AI · Software
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <article key={exp.company} className="rounded-sm border border-border bg-background/80 p-4 space-y-2">
              <div className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{exp.period}</div>
              <h3 className="text-sm font-semibold text-foreground">{exp.company}</h3>
              <div className="text-xs font-medium text-muted">{exp.role}</div>
              <ul className="space-y-1 pt-1 text-sm text-muted leading-relaxed list-disc list-inside">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl font-medium tracking-tight text-foreground">Education</h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Undergraduate</span>
          </div>
          <div className="rounded-sm border border-border bg-background/80 p-4 space-y-1">
            <div className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-muted">2024 - 2028</div>
            <h4 className="text-sm font-semibold text-foreground">BSc in Statistics</h4>
            <p className="text-xs text-muted">Ton Duc Thang University · Faculty of Mathematics &amp; Statistics</p>
          </div>
        </div>

        <div className="space-y-3" aria-labelledby="organizations-title">
          <div className="flex items-baseline justify-between gap-4">
            <h3 id="organizations-title" className="font-serif text-2xl font-medium tracking-tight text-foreground">
              Organizations
            </h3>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Community</span>
          </div>
          <div className="space-y-3">
            {organizations.map((org) => (
              <div key={org.name} className="rounded-sm border border-border bg-background/80 p-4 space-y-0.5">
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
                  onClick={() => setSelectedFocusTitle((prev) => (prev === area.title ? null : area.title))}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-sm border px-3.5 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background/80 text-foreground"
                  }`}
                >
                  <span>{area.title}</span>
                </button>
              );
            })}
          </div>

          {selectedFocus && (
            <article className="rounded-sm border border-border bg-surface/50 p-4 space-y-2.5">
              <h4 className="font-serif text-lg font-medium text-foreground">{selectedFocus.title}</h4>
              <p className="text-sm text-muted leading-relaxed">{selectedFocus.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedFocus.tags.map((tag) => (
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
      </section>

      <Technologies />
    </div>
  );
}
