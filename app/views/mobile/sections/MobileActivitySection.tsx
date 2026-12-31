import { useEffect, useRef, useState } from "react";
import type { ContributionDay } from "../../../data/github-activity-schema";
import { githubSnapshot, recentWeeks, useGitHubEvents } from "../../../hooks/useGitHubEvents";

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

/**
 * Mobile GitHub Activity section (< 768px): metrics, horizontal-scroll heatmap, and feed.
 */
export default function MobileActivitySection() {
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
    <section id="activity" data-github-activity aria-labelledby="activity-title" className="relative w-full px-4 py-10">
      <div className="space-y-6 reveal">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="activity-title" className="font-serif text-3xl font-medium tracking-tight text-foreground">
            GitHub Activity
          </h2>
          <a
            href={githubSnapshot.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm border border-border bg-surface/60 px-3 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-all active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span>@{githubSnapshot.username}</span>
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div className="grid grid-cols-3 divide-x divide-border border-y border-border py-4">
          <div className="pr-2 space-y-1">
            <div className="font-sans text-xl font-semibold tracking-tight tabular-nums text-foreground">
              {githubSnapshot.totalContributions.toLocaleString("en-US")}
            </div>
            <div className="font-sans text-[9.5px] font-medium uppercase tracking-[0.06em] text-muted">
              Contributions
            </div>
          </div>
          <div className="px-2 space-y-1">
            <div className="font-sans text-xl font-semibold tracking-tight tabular-nums text-foreground">
              {githubSnapshot.activeDays}
            </div>
            <div className="font-sans text-[9.5px] font-medium uppercase tracking-[0.06em] text-muted">
              Active Days
            </div>
          </div>
          <div className="pl-2 space-y-1">
            <div className="font-sans text-xl font-semibold tracking-tight tabular-nums text-foreground">
              {githubSnapshot.currentStreak}d
            </div>
            <div className="font-sans text-[9.5px] font-medium uppercase tracking-[0.06em] text-muted">
              Streak
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div
            ref={heatmapScrollRef}
            className="overflow-x-auto pb-2 [scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]"
          >
            <div role="grid" aria-label="Recent GitHub contribution heatmap" className="inline-flex gap-1 min-w-max">
              {recentWeeks.map((week, weekIdx) => (
                <div key={weekIdx} role="row" className="flex flex-col gap-1">
                  {week.map((day) => {
                    const isSelected = selectedDay?.date === day.date;
                    return (
                      <button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        aria-label={`${day.count} contributions on ${day.date}`}
                        onClick={() => setSelectedDay(day)}
                        className={`h-4 w-4 rounded-[2px] touch-manipulation transition-transform duration-150 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          levelClasses[day.level]
                        } ${isSelected ? "ring-1 ring-foreground ring-offset-1 ring-offset-background scale-110" : ""}`}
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
                : "Tap a day to inspect"}
            </span>
            <div className="flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.1em]">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span key={lvl} aria-hidden="true" className={`inline-block h-2.5 w-2.5 rounded-[2px] ${levelClasses[lvl]}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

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
                    className="flex min-h-11 items-center justify-between gap-3 py-3 transition-transform active:scale-[0.99] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex rounded-sm border border-border bg-surface/60 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground">
                          {ev.actionLabel}
                        </span>
                        <span className="text-sm font-medium text-foreground break-words">{ev.repo}</span>
                      </div>
                      <p className="text-xs text-muted truncate">{ev.summary}</p>
                    </div>
                    <span className="shrink-0 font-sans text-xs text-muted">
                      {formatRelativeDate(ev.createdAt)} ↗
                    </span>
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
