# Portfolio documentation

[Documentation index](README.md)

Maintainer and AI-agent reference for Ryan Tran's static single-page portfolio (`Ryan Tran — Portfolio`).

## Scope & Invariants

- **Runtime & Build**: Node.js `>=22.12.0`, React 19, React Router 7 Framework Mode (`ssr: false`, `prerender: ["/"]`, `basename: "/my-portfolio/"`), Vite 6, Tailwind CSS 4, Zod 4.
- **Deployment Target**: GitHub Pages under `/my-portfolio/`. All internal links, prerendered routes, and `public/` asset URLs must preserve this base path.
- **Static Product**: No application backend, database, project detail route, or Markdown article pipeline.

## Agent Quick-Lookup

| Domain / Task | Entry Doc | Primary Files | Verification |
|---|---|---|---|
| System overview & invariants | [Overview](overview.md) | `app/routes/home.tsx`, `src/lib/constants.ts` | `npm run check` |
| Symbol-to-file index | [Source code map](reference/code-map.md) | `app/`, `src/`, `scripts/`, `tests/` | `npm run check` |
| Rendering, static build & routing | [Architecture](architecture/README.md) | `react-router.config.ts`, `scripts/prepare-static-artifact.mjs` | `npm run build` |
| Homepage sections & navigation | [Homepage and navigation](features/homepage-and-navigation.md) | `Hero.tsx`, `AboutMe.tsx`, `Technologies.tsx`, `Navbar.tsx`, `MobileOverlay.tsx` | `npm run test:smoke` |
| Project Hub accordion & reveal | [Project Hub](features/project-hub.md) | `app/components/sections/ProjectHub.tsx`, `app/data/project-hub.ts` | `npx playwright test tests/e2e/project-hub.spec.ts` |
| GitHub Activity heatmap & refresh | [GitHub Activity](features/github-activity.md) | `app/components/sections/GitHubActivity.tsx` | `npx vitest run tests/github-activity.test.ts` |
| Project catalog schema & authoring | [Data](data/README.md) | `app/data/project-schema.ts`, `app/data/projects.json` | `npm run test:unit` |
| GitHub activity schema & CI sync | [GitHub activity schema](data/github-activity-schema.md) | `app/data/github-activity-schema.ts`, `scripts/fetch-github-activity.mjs` | `npx vitest run tests/github-activity.test.ts` |
| Styling tokens, animations & assets | [Design](design/README.md) | `src/styles/global.css`, `src/styles/boxes.css`, `public/` | `npm run test:visual` |
| Local setup, MCP & testing | [Development](development/README.md) | `.agents/mcp/servers.json`, `playwright.config.ts`, `tests/` | `npm test` |
| Pre-deploy checklist & GitHub Pages | [GitHub Pages deployment](deployment/github-pages.md) | `.github/workflows/deploy.yml`, `.github/workflows/sync-github-activity.yml` | `npm run check && npm run build && npm test` |

## Directory

- [Overview](overview.md)
- [Architecture](architecture/README.md)
  - [Rendering and static artifacts](architecture/rendering.md)
  - [Routing and navigation](architecture/routing.md)
- [Features](features/README.md)
  - [Homepage and navigation](features/homepage-and-navigation.md)
  - [Project Hub](features/project-hub.md)
  - [GitHub Activity](features/github-activity.md)
- [Data](data/README.md)
  - [Project overview authoring](data/content-authoring.md)
  - [Project overview schema](data/project-schema.md)
  - [GitHub activity schema](data/github-activity-schema.md)
- [Design](design/README.md)
  - [Styling and assets](design/styling-and-assets.md)
- [Development](development/README.md)
  - [Local development setup](development/setup.md)
  - [Shared MCP setup](development/mcp.md)
  - [Testing and visual baselines](development/testing.md)
- [Deployment](deployment/README.md)
  - [GitHub Pages deployment](deployment/github-pages.md)
- [Reference](reference/README.md)
  - [Source code map](reference/code-map.md)
  - [Configuration and commands](reference/configuration.md)

## Reference conventions

Documentation uses **relative repository paths** paired with **exact exported symbol names** (e.g., `app/components/sections/GitHubActivity.tsx` → `GitHubActivity`) instead of commit-pinned line numbers, so references remain accurate for live code search and agent indexing.

## Maintaining documentation

- Update behavior, schemas, references, and index tables alongside code changes.
- Validate JSON examples against their Zod schemas (`project-schema.ts`, `github-activity-schema.ts`).
- Verify relative links, anchors, and `git diff --check` before committing.
- Keep `docs/README.md` and `docs/reference/code-map.md` synchronized whenever files or exported symbols are added, renamed, or removed.

## Source references

- `app/routes.ts` → `export default`
- `app/routes/home.tsx` → `Home`, `meta`
- `package.json` → `"scripts"`

## Related documents

- [Overview](overview.md)
- [Source code map](reference/code-map.md)
