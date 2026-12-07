# GitHub activity schema

[Documentation index](../README.md) · [Section index](README.md)

Zod schema, static snapshot format, and daily GitHub Actions sync pipeline for the `GitHubActivity` section.

## Scope & Invariants

- **Validated Snapshot**: `app/data/github-activity.json` is validated against `githubActivitySchema` (`app/data/github-activity-schema.ts`).
- **Automated Sync**: `.github/workflows/sync-github-activity.yml` runs `scripts/fetch-github-activity.mjs` on a daily schedule (and `workflow_dispatch`) and commits updated snapshots when changed.
- **Resilient Rendering**: `GitHubActivity` renders directly from the snapshot and treats live browser refresh as a progressive enhancement cached in `sessionStorage`.

## Schema fields (`githubActivitySchema`)

| Field | Type / Rule |
|---|---|
| `username` | Non-empty string |
| `profileUrl` | Valid URL |
| `updatedAt` | Non-empty ISO timestamp string |
| `totalContributions` | Non-negative integer |
| `activeDays` | Non-negative integer |
| `currentStreak` | Non-negative integer |
| `weeks` | Non-empty array of week columns, each an array of `contributionDaySchema` (`date` `YYYY-MM-DD`, `count` int `>=0`, `level` `0..4`) |
| `recentEvents` | Array of `recentEventSchema` (`id`, `type`, `actionLabel`, `repo`, `repoUrl`, `summary`, `createdAt`) |

## Sync pipeline

1. `scripts/fetch-github-activity.mjs` queries GitHub GraphQL (when `GITHUB_TOKEN` is present) and public REST events, computes `activeDays` and `currentStreak`, and writes `app/data/github-activity.json`.
2. `.github/workflows/sync-github-activity.yml` executes the script, validates via `tests/github-activity.test.ts` / build checks, and pushes snapshot updates if the file changed.
3. Run `npx vitest run tests/github-activity.test.ts` to verify snapshot integrity locally.

## Source references

- `app/data/github-activity-schema.ts` → `contributionDaySchema`, `recentEventSchema`, `githubActivitySchema`, `ContributionDay`, `RecentGitHubEvent`, `GitHubActivitySnapshot`
- `app/data/github-activity.json` → synced snapshot
- `scripts/fetch-github-activity.mjs` → data sync script
- `.github/workflows/sync-github-activity.yml` → `Sync GitHub Activity`
- `tests/github-activity.test.ts` → schema & data assertions

## Related documents

- [GitHub Activity](../features/github-activity.md)
- [GitHub Pages deployment](../deployment/github-pages.md)
