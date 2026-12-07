# GitHub Activity

[Documentation index](../README.md) · [Section index](README.md)

Self-built monochrome contribution heatmap, summary metrics, and recent public events with static CI snapshot fallback and client-side refresh.

## Scope & Invariants

- **No Third-Party Chart Library**: Rendered directly with React and Tailwind CSS Grid (`role="grid"`).
- **Static-First**: Ships with `app/data/github-activity.json` baked into the bundle so SSR/prerender and offline views render immediately.
- **Client Refresh**: On mount, optionally refreshes recent public events from GitHub REST API and caches results in `sessionStorage` to avoid redundant requests per session.

## UI & Interaction

- **Heatmap Grid**: 30-week (`205`-day) monochrome CSS Grid where each day cell uses `aspect-square` and maps contribution `level` (`0..4`) to theme-aware monochrome intensities.
- **Touch & Pointer Behavior**: Clicking/tapping a day cell (`onClick={() => setSelectedDay(day)}`) selects that date's detail readout without focus/click toggle cancellation on mobile; leaving `[role="grid"]` (`onMouseLeave`) clears hover/pointer selection.
- **Summary Metrics**: 3-column `tabular-nums` strip displaying `totalContributions`, `activeDays`, and `currentStreak`.
- **Recent Events**: Displays up to 5 recent public events with repository link, action label, summary, and timestamp.

## Source references

- `app/components/sections/GitHubActivity.tsx` → `GitHubActivity`
- `app/data/github-activity-schema.ts` → `githubActivitySchema`, `GitHubActivitySnapshot`
- `app/data/github-activity.json` → static snapshot

## Related documents

- [GitHub activity schema](../data/github-activity-schema.md)
- [Homepage and navigation](homepage-and-navigation.md)
