# Configuration and commands

[Documentation index](../README.md) · [Section index](README.md)

Runtime/build settings, npm scripts, environment inputs, and base-URL checklist.

## Scope & Invariants

- **Base URL**: `/my-portfolio/` must stay consistent across `react-router.config.ts`, `vite.config.ts`, `src/lib/constants.ts`, `scripts/prepare-static-artifact.mjs`, `scripts/static-preview.mjs`, `playwright.config.ts`, and `public/robots.txt`.
- **Fixture Isolation**: `tests/fixtures/vite.config.ts` serves on port `4174` independently of the production base path.

## Configuration files

- `package.json` — Scripts and dependency ranges (`Node >=22.12.0`).
- `vite.config.ts` — Vite `base: "/my-portfolio/"`, Tailwind CSS 4 plugin, React Router plugin.
- `react-router.config.ts` — `basename: "/my-portfolio/"`, `ssr: false`, `prerender: ["/"]`.
- `tsconfig.json` — Strict TypeScript (`ES2022`, `bundler`, React JSX).
- `vitest.config.ts` — Unit test runner targeting `tests/*.test.ts`.
- `playwright.config.ts` — Chromium E2E & visual config managing preview (`4173`) and fixture (`4174`) servers.
- `.agents/mcp/servers.json` — Shared MCP source of truth (`mcp:sync` updates client configs and `.agents/mcp/generated.json`).

## Npm scripts

| Script | Command | Purpose |
|---|---|---|
| `dev` | `react-router dev` | Local Vite dev server at `http://localhost:5173/my-portfolio/` |
| `build` | `react-router build && node scripts/prepare-static-artifact.mjs` | Build static bundle + sitemap + `404.html` |
| `check` | `react-router typegen && tsc --noEmit` | Route typegen and strict TypeScript check |
| `test` | `npm run test:unit && npm run test:smoke && npm run test:visual` | Full local verification suite |
| `test:unit` | `vitest run` | Unit and SSR render tests |
| `test:smoke` | `playwright test tests/e2e/smoke.spec.ts tests/e2e/static-artifact.spec.ts tests/e2e/project-hub.spec.ts` | Functional & static artifact E2E tests |
| `test:visual` | `playwright test tests/e2e/visual.spec.ts` | Visual regression snapshots |
| `test:watch` | `vitest` | Watch mode for unit tests |
| `preview` | `node scripts/static-preview.mjs` | Serve `dist/` locally on port `4173` |
| `mcp:sync` | `node .agents/mcp/sync.mjs` | Sync `.agents/mcp/servers.json` to AI client configs |
| `mcp:check` | `node .agents/mcp/sync.mjs --check` | Verify client MCP configs match source |
| `mcp:test` | `node --test .agents/mcp/sync.test.mjs` | Offline unit tests for MCP sync script |

## Environment and state

| Input | Effect |
|---|---|
| `PORT` | Preview server port (default `4173`) |
| `PLAYWRIGHT_TEST_BASE_URL` | Override production test URL (default `http://127.0.0.1:4173/my-portfolio/`) |
| `PLAYWRIGHT_EXECUTABLE_PATH` | Optional browser binary override |
| `CI` | Non-empty enables 1 worker, retries, `forbidOnly`, GitHub reporter, disables server reuse |
| `GITHUB_TOKEN` | Optional token for `scripts/fetch-github-activity.mjs` (used in `sync-github-activity.yml` for GraphQL contribution totals) |
| `localStorage` (`theme`) | Persisted dark/light mode preference |
| `sessionStorage` (`gh_activity_*`) | Client-side cache for `GitHubActivity` live refresh |
| `STITCH_API_KEY` | Optional development-tool credential for Stitch MCP (not used by app runtime/build) |

## Changing the public base URL

Update all of the following in lockstep before rebuilding and testing:
1. `react-router.config.ts` (`basename`)
2. `vite.config.ts` (`base`)
3. `src/lib/constants.ts` (`SITE.site`, `SITE.base`)
4. `scripts/prepare-static-artifact.mjs` (origin/base/copy paths)
5. `scripts/static-preview.mjs` (`basePath`)
6. `public/robots.txt`
7. `playwright.config.ts` and `tests/e2e/*.spec.ts` URL expectations

## Source references

- `package.json` → `"scripts"`
- `vite.config.ts` → `export default`
- `react-router.config.ts` → `export default`
- `src/lib/constants.ts` → `SITE`
- `playwright.config.ts` → `baseURL`

## Related documents

- [Source code map](code-map.md)
- [Local setup](../development/setup.md)
- [Shared MCP setup](../development/mcp.md)
- [GitHub Pages deployment](../deployment/github-pages.md)
