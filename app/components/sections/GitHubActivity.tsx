import { useEffect, useRef, useState } from "react";
import type { ContributionDay } from "../../data/github-activity-schema";
import { githubSnapshot, recentWeeks, useGitHubEvents } from "../../hooks/useGitHubEvents";

const snapshot = githubSnapshot;

const levelClasses: Record<ContributionDay["level"], string> = {
  0: "bg-surface border border-border/60",
  1: "bg-foreground/20",
  2: "bg-foreground/45",
  3: "bg-foreground/75",
  4: "bg-foreground",
};

function formatRelativeDate(isoDate: string): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return isoDate;
  const diffDays = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1d ago";
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(timestamp));
}

export default function GitHubActivity() {
  const heatmapScrollRef = useRef<HTMLDivElement>(null);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const recentEvents = useGitHubEvents();

  useEffect(() => {
    const el = heatmapScrollRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth;
    }
  }, []);

  return (
    <section
      id="activity"
      data-github-activity
      aria-labelledby="activity-title"
      className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14"
    >
      <div className="w-full space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="activity-title" className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
            GitHub Activity
          </h2>
          <a
            href={snapshot.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 sm:min-h-9 items-center gap-1.5 rounded-sm border border-border bg-surface/60 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:border-foreground hover:text-foreground"
          >
            <span>@{snapshot.username}</span>
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-3 divide-x divide-border border-y border-border py-4">
          <div className="pr-2 sm:pr-5 space-y-1">
            <div className="font-sans text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-foreground">
              {snapshot.totalContributions.toLocaleString("en-US")}
            </div>
            <div className="font-sans text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.12em] text-muted">
              Contributions
            </div>
          </div>
          <div className="px-2 sm:px-5 space-y-1">
            <div className="font-sans text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-foreground">
              {snapshot.activeDays}
            </div>
            <div className="font-sans text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.12em] text-muted">
              Active Days
            </div>
          </div>
          <div className="pl-2 sm:pl-5 space-y-1">
            <div className="font-sans text-xl sm:text-2xl font-semibold tracking-tight tabular-nums text-foreground">
              {snapshot.currentStreak}d
            </div>
            <div className="font-sans text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.12em] text-muted">
              Streak
            </div>
          </div>
        </div>

        {/* Monochrome Contribution Heatmap (Last 30 Weeks) */}
        <div className="space-y-3">
          <div
            ref={heatmapScrollRef}
            className="overflow-x-auto sm:overflow-visible pb-2 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
          >
            <div
              role="grid"
              aria-label="Recent GitHub contribution heatmap"
              onMouseLeave={() => setSelectedDay(null)}
              style={{ "--heatmap-cols": recentWeeks.length } as React.CSSProperties}
              className="inline-flex sm:grid sm:w-full sm:[grid-template-columns:repeat(var(--heatmap-cols),minmax(0,1fr))] gap-1 sm:gap-1.5 min-w-max sm:min-w-0"
            >
              {recentWeeks.map((week, weekIdx) => (
                <div key={weekIdx} role="row" className="flex flex-col gap-1 sm:gap-1.5">
                  {week.map((day) => {
                    const isSelected = selectedDay?.date === day.date;
                    return (
                      <button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        aria-label={`${day.count} contributions on ${day.date}`}
                        onMouseEnter={() => setSelectedDay(day)}
                        onFocus={() => setSelectedDay(day)}
                        onClick={() => setSelectedDay(day)}
                        className={`h-4 w-4 sm:h-auto sm:w-full sm:aspect-square rounded-[2px] touch-manipulation transition-transform duration-150 cursor-pointer ${
                          levelClasses[day.level]
                        } ${isSelected ? "ring-1 ring-foreground ring-offset-1 ring-offset-background scale-110" : "hover:scale-110"}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <span className="font-sans text-xs text-muted" aria-live="polite">
              {selectedDay
                ? `${selectedDay.count} ${selectedDay.count === 1 ? "contribution" : "contributions"} on ${selectedDay.date}`
                : "Hover or tap a day to inspect"}
            </span>
            <div className="flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.1em]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  aria-hidden="true"
                  className={`inline-block h-2.5 w-2.5 rounded-[2px] ${levelClasses[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Recent Activity Feed */}
        {recentEvents.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                Recent Activity
              </h3>
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Latest {recentEvents.length} Events
              </span>
            </div>

            <ul className="divide-y divide-border border-y border-border">
              {recentEvents.map((ev) => (
                <li key={ev.id}>
                  <a
                    href={ev.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center justify-between gap-4 py-3 transition-colors hover:bg-surface/40 px-1 -mx-1 rounded-sm"
                  >
                    <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <span className="inline-flex rounded-sm border border-border bg-surface/60 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
                          {ev.actionLabel}
                        </span>
                        <span className="text-sm font-medium text-foreground break-words sm:truncate">
                          {ev.repo}
                        </span>
                      </div>
                      <span className="text-sm text-muted truncate">{ev.summary}</span>
                    </div>

                    <div className="shrink-0 flex items-center gap-2 font-sans text-xs text-muted">
                      <span>{formatRelativeDate(ev.createdAt)}</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                      >
                        ↗
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
