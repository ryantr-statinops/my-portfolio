# Project overview

[Documentation index](README.md)

Ryan Tran's static single-page portfolio (`Ryan Tran — Portfolio`) presents profile context, interactive project overviews, technical stack, and live-synced GitHub contribution activity.

## Scope & Invariants

- **Single-Page Route**: `/` (`app/routes/home.tsx`) is the sole prerendered route; section navigation uses smooth scrolling (`navigateToSection`).
- **Base Path**: `basename: "/my-portfolio/"` for GitHub Pages deployment.
- **Static Delivery**: Built into `dist/client/` and served as static files; `ssr: false` with build-time prerendering.

## Current product

The homepage renders six primary sections inside `SiteShell` (`Navbar`, `MobileOverlay`, `VerticalStepper`, `FloatingContact`, `Footer`):

1. **Hero** (`Hero`) — Profile avatar (`public/images/avt.webp`), role subtitle (`Quantitative Research - Financial Engineering`), headline (`Explore, develop & iterate.`), and summary.
2. **About Me** (`AboutMe`) — Bio, `Open to work` status, `Current Focus` interactive marquee (`47s` infinite strip with hover/tap detail drawer), `Education`, and `Ton Duc Thang University Startup Club` experience.
3. **Project Hub** (`ProjectHub`) — Option 1 Editorial Index (`max-w-3xl`) with `Featured Work` 3-row lookbook accordion, category tabs (`Software Engineering`, `Data Engineering`, `AI Engineering`, `Other`), sliding active indicator, and Dior-style lookbook mask reveal over a twelve-project curated catalog.
4. **Technologies** (`Technologies`) — Categorized technical stack grid.
5. **GitHub Activity** (`GitHubActivity`) — Self-built 30-week (`205`-day) monochrome CSS Grid contribution heatmap, 3-column `tabular-nums` summary, and 5 recent public events backed by daily CI sync (`sync-github-activity.yml`) and client `sessionStorage` refresh.
6. **Footer** (`Footer`) — Closing connect prompt and links.

There is no project detail route, Markdown article pipeline, runtime terminal, application backend, or database.

## Stack

- **UI & Routing**: React 19, React Router 7 Framework Mode (`@react-router/dev`, `@react-router/node`, `react-router`).
- **Build & Styling**: Vite 6, Tailwind CSS 4 (`@tailwindcss/vite`), custom CSS tokens/animations (`src/styles/global.css`, `src/styles/boxes.css`).
- **Validation**: Zod 4 (`app/data/project-schema.ts`, `app/data/github-activity-schema.ts`).
- **Testing & Tooling**: TypeScript 5.9, Vitest 5, Playwright 1.63, Node.js `>=22.12.0` (CI runs `22.12.0`).

## Repository layout

| Directory | Responsibility |
|---|---|
| `app/` | Routes, layout shell, section/interactive components, Zod-validated data modules |
| `src/` | Shared constants (`src/lib/`), stylesheets (`src/styles/`), bundled fonts (`src/assets/fonts/`) |
| `public/` | Static images (`public/images/avt.webp`), icons, `robots.txt` |
| `scripts/` | Build artifact preparation (`prepare-static-artifact.mjs`), preview server (`static-preview.mjs`), GitHub data sync (`fetch-github-activity.mjs`) |
| `tests/` | Vitest unit/render tests, isolated fixtures (`tests/fixtures/`), Playwright E2E and visual snapshots (`tests/e2e/`) |
| `docs/` | Maintainer and agent-indexed documentation |
| `.github/workflows/` | GitHub Pages build/deploy (`deploy.yml`) and daily GitHub activity sync (`sync-github-activity.yml`) |
| `.agents/` | Shared MCP configuration (`servers.json`, `sync.mjs`) and workspace skills |

## Source references

- `package.json` → `"scripts"`, `"dependencies"`
- `app/routes/home.tsx` → `Home`, `meta`
- `app/data/projects.json` → production project catalog
- `app/data/github-activity.json` → synced GitHub activity snapshot

## Related documents

- [Architecture](architecture/README.md)
- [Source code map](reference/code-map.md)
- [Project Hub](features/project-hub.md)
- [GitHub Activity](features/github-activity.md)
