# Source code map

[Documentation index](../README.md) · [Section index](README.md)

Layered symbol-to-file index for rapid agent lookup and codebase navigation.

## Routes & Shell

| File | Exported Symbols | Role | Tests |
|---|---|---|---|
| [app/routes.ts](../../app/routes.ts) | `export default` | React Router route table (`index("routes/home.tsx")`) | `tests/e2e/smoke.spec.ts` |
| [app/root.tsx](../../app/root.tsx) | `links`, `meta`, `Layout`, `App` | HTML shell, fonts, theme bootstrap, global meta | `tests/e2e/smoke.spec.ts` |
| [app/entry.server.tsx](../../app/entry.server.tsx) | `streamTimeout`, `handleRequest` | Prerendering server entry | `npm run build` |
| [app/routes/home.tsx](../../app/routes/home.tsx) | `meta`, `Home` | Single-page composition of all 6 homepage sections | `tests/e2e/smoke.spec.ts`, `tests/e2e/visual.spec.ts` |
| [app/components/layout/SiteShell.tsx](../../app/components/layout/SiteShell.tsx) | `SiteShell` | Page frame wrapping `Navbar`, `MobileOverlay`, main, `Footer` | `tests/e2e/smoke.spec.ts` |
| [app/components/layout/Navbar.tsx](../../app/components/layout/Navbar.tsx) | `Navbar` | Fixed header, desktop section links, mobile menu trigger | `tests/e2e/smoke.spec.ts` |
| [app/components/layout/MobileOverlay.tsx](../../app/components/layout/MobileOverlay.tsx) | `MobileOverlay` | Top-Down Editorial Drawer (M2) with `inert` & backdrop close | `tests/e2e/smoke.spec.ts` |
| [app/components/layout/ThemeToggle.tsx](../../app/components/layout/ThemeToggle.tsx) | `ThemeToggle` | Light/dark theme toggle persisted to `localStorage` | `tests/e2e/smoke.spec.ts` |
| [app/components/layout/VerticalStepper.tsx](../../app/components/layout/VerticalStepper.tsx) | `VerticalStepper` | Section progress indicator (`#hero`..`#github`) | `tests/e2e/smoke.spec.ts` |
| [app/components/layout/Footer.tsx](../../app/components/layout/Footer.tsx) | `Footer` | Closing connect prompt and external links | `tests/footer-render.test.ts` |

## Sections & Interactive Widgets

| File | Exported Symbols | Role | Tests |
|---|---|---|---|
| [app/components/sections/Hero.tsx](../../app/components/sections/Hero.tsx) | `Hero` | Avatar (`avt.webp`), subtitle, headline, summary | `tests/e2e/visual.spec.ts` |
| [app/components/sections/AboutMe.tsx](../../app/components/sections/AboutMe.tsx) | `AboutMe` | Bio, `Current Focus` 47s marquee + hover/tap drawer, Education, Club | `tests/about-render.test.ts` |
| [app/components/sections/ProjectHub.tsx](../../app/components/sections/ProjectHub.tsx) | `ProjectOverviewPanel`, `ProjectHub` | Option 1 Editorial Index, Featured Work accordion, lookbook mask reveal | `tests/project-hub-render.test.ts`, `tests/e2e/project-hub.spec.ts` |
| [app/components/sections/Technologies.tsx](../../app/components/sections/Technologies.tsx) | `Technologies` | Categorized technical stack grid | `tests/e2e/smoke.spec.ts` |
| [app/components/sections/GitHubActivity.tsx](../../app/components/sections/GitHubActivity.tsx) | `GitHubActivity` | 30-week monochrome heatmap, 3-col summary, 5 events, `sessionStorage` sync | `tests/github-activity.test.ts`, `tests/e2e/smoke.spec.ts` |
| [app/components/ProjectStatusBadge.tsx](../../app/components/ProjectStatusBadge.tsx) | `PROJECT_STATUS`, `ProjectStatusBadge` | Editorial lifecycle status badge | `tests/project-hub-render.test.ts` |
| [app/components/interactive/FloatingContact.tsx](../../app/components/interactive/FloatingContact.tsx) | `FloatingContact` | Floating quick-contact popover | `tests/floating-contact-render.test.ts` |
| [app/components/interactive/VideoBackground.tsx](../../app/components/interactive/VideoBackground.tsx) | `VideoBackground` | Optional ambient video background layer | `tests/e2e/smoke.spec.ts` |

## Data, Schemas & Shared Utilities

| File | Exported Symbols | Role | Tests |
|---|---|---|---|
| [app/data/project-schema.ts](../../app/data/project-schema.ts) | `projectCategorySchema`, `projectStatusSchema`, `ProjectStatus`, `repositoryUrlSchema`, `projectSchema`, `projectCatalogSchema`, `ProjectOverview` | Zod schema for 12-project catalog | `tests/project-catalog.test.ts` |
| [app/data/projects.json](../../app/data/projects.json) | JSON catalog | Curated production project overviews | `tests/project-catalog.test.ts` |
| [app/data/projects.ts](../../app/data/projects.ts) | `projects` | Validated project catalog export | `tests/project-catalog.test.ts` |
| [app/data/github-activity-schema.ts](../../app/data/github-activity-schema.ts) | `githubActivitySchema`, `GitHubActivityData` | Zod schema for GitHub contribution heatmap & events | `tests/github-activity.test.ts` |
| [app/data/github-activity.json](../../app/data/github-activity.json) | JSON snapshot | Daily-synced GitHub contribution & event snapshot | `tests/github-activity.test.ts` |
| [src/lib/constants.ts](../../src/lib/constants.ts) | `SITE`, `CATEGORY_IDS`, `CATEGORY_MAP` | Site metadata (`Ryan Tran — Portfolio`), base URL, category definitions | `tests/project-hub.test.ts` |
| [src/lib/sectionNavigation.ts](../../src/lib/sectionNavigation.ts) | `navigateToSection` | Smooth section scroll helper | `tests/e2e/smoke.spec.ts` |
| [src/styles/global.css](../../src/styles/global.css) | CSS tokens & keyframes | Light/dark variables, `animate-focus-marquee`, `animate-editorial-mask`, `animate-editorial-rise` | `tests/e2e/visual.spec.ts` |
| [src/styles/boxes.css](../../src/styles/boxes.css) | Scoped box styles | Brutalist/editorial container accents | `tests/e2e/visual.spec.ts` |

## Scripts, CI & Tests

| File | Entry / Export | Role |
|---|---|---|
| [scripts/prepare-static-artifact.mjs](../../scripts/prepare-static-artifact.mjs) | CLI script | Copies `dist/client` into `dist/`, builds `sitemap-*.xml` and `404.html` |
| [scripts/static-preview.mjs](../../scripts/static-preview.mjs) | `resolveFile` | Local static preview server at `/my-portfolio/` |
| [scripts/fetch-github-activity.mjs](../../scripts/fetch-github-activity.mjs) | CLI script | Fetches GitHub GraphQL/REST activity into `app/data/github-activity.json` |
| [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml) | `Deploy to GitHub Pages` | Validates (`unit`, `check`, `build`, `smoke`, `visual`) and deploys `main` to Pages |
| [.github/workflows/sync-github-activity.yml](../../.github/workflows/sync-github-activity.yml) | `Sync GitHub Activity` | Daily cron + manual sync of `app/data/github-activity.json` |
| `tests/*.test.ts` | Vitest suite | Unit & SSR render assertions (`project-catalog`, `project-hub`, `project-hub-render`, `about-render`, `footer-render`, `floating-contact-render`, `github-activity`) |
| `tests/e2e/*.spec.ts` | Playwright suite | Browser E2E (`smoke`, `project-hub`, `static-artifact`, `visual`) |
| `tests/fixtures/*` | Fixture app | Isolated `ProjectHub` harness on port `4174` |

## Related documents

- [Configuration and commands](configuration.md)
- [Documentation index](../README.md)
