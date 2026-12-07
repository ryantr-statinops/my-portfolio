# Testing and visual baselines

[Documentation index](../README.md) · [Section index](README.md)

Validate the twelve-project production catalog and isolated populated/empty Hub fixtures.

## Contents

- [Commands and coverage](#commands-and-coverage)
- [Test environments](#test-environments)
- [Visual contract](#visual-contract)
- [Baseline review](#baseline-review)
- [Source references](#source-references)
- [Related documents](#related-documents)

## Commands and coverage

| Command | Coverage |
|---|---|
| `npm run test:unit` | Schema (`project-schema`, `github-activity-schema`), lifecycle statuses, catalog, selection helpers, and SSR render tests (`about`, `footer`, `floating-contact`, `project-hub`) |
| npm run check | Route type generation and TypeScript |
| npm run mcp:check | Read-only check that generated MCP client configurations match the shared manifest |
| npm run mcp:test | Offline Node tests for MCP adapters, sync preservation/conflicts and credential-header resolution |
| npm run test:smoke | Production homepage, hashes/mobile/keyboard, legacy 404s, sitemap and populated fixture interactions |
| npm run test:visual | Dark/light homepage and populated Hub snapshots at three sizes |
| npm test | Unit, smoke and visual in sequence; excludes type-check and MCP checks/tests |

MCP tests use temporary files and synthetic credentials; they do not contact
Stitch or launch browsers. Run them when changing MCP tooling. The current
GitHub Actions workflow does not run these separate MCP commands. For live
connection verification and client setup, see [Shared MCP setup](mcp.md).

Unit fallback tests render the real component with ReactDOMServer and ensure all overviews, lifecycle labels and repository links exist before hydration. Populated browser tests verify order, retained selection, category fallback, clearing stale panels, repo target, keyboard operation and 320 px overflow. A desktop geometry assertion checks that the panel actually sits beside the list.

About Me tests verify prerendered profile/education/contacts, the six focus headings in order, external-link hints, keyboard traversal, section navigation and responsive column counts at 1280, 768 and 320 px. A no-JavaScript browser case checks visible profile content. Full-section About Me and Connect screenshots include their complete content and temporarily hide the viewport-fixed Primary navigation to avoid overlay artifacts in the tall capture. Browser navigation tests verify the real navbar and heading clearance separately.

Connect tests cover four link destinations, external-link hints, 44 px targets, keyboard order, the 55/45 desktop ratio, compact height, mobile navigation, reduced-motion Back to top and no-JavaScript rendering. Contact links are inspected without sending messages or placing calls. Desktop tests also check section highlights and clearing at Hero, plus the bounded project list, keyboard selection of its last entry and matching overview height.

## Test environments

Install browsers with npx playwright install chromium (or --with-deps chromium where Linux dependency installation is permitted). Playwright builds/serves the production artifact on port 4173 and starts a separate Vite fixture server on 4174. Fixtures live under tests/fixtures and are not imported by application routes or copied into dist. The fixture stylesheet imports real global styles and explicitly scans app classes.

Playwright writes artifacts into `test-results/` by default. If a local `test-results/` directory is root-owned (e.g., after container runs), pass `--output=/tmp/pw-test-results` to Playwright commands. See [Pre-Deploy Verification Checklist](../deployment/github-pages.md#pre-deploy-verification-checklist) for the full release gate sequence.

## Visual contract

Themes: dark and light. Viewports: desktop 1280×800, tablet 768×1024 and mobile 375×667. Each case captures Hero, the full About Me section, populated Project Hub, the full Connect footer and the populated fixture Hub after selecting Software Later. Videos are paused/hidden, transitions disabled and reveal elements activated.

Pixel-ratio allowances remain 0.08 mobile and 0.05 elsewhere, with a 15-second assertion timeout. Dimension changes still matter. Failure traces/screenshots/videos are retained.

## Baseline review

Inspect expected, actual and diff images before updating. Use npm run test:visual -- --grep "dark tablet" --update-snapshots for a targeted intentional change, inspect changed PNGs, then rerun without update mode. Do not hide failures by raising thresholds. The fixture must have real styles before its baseline is accepted.

Production smoke tests read the validated catalog and check all project selections, statuses and repository links. Static-artifact tests require all twelve overviews in prerendered HTML. Unit tests lock the curated IDs, status assignments, priorities and category counts; update these expectations deliberately when changing the selection. The fixture URL ?empty preserves empty-catalog coverage; the AI category in the populated fixture preserves empty-category coverage.

## Source references

- `tests/project-hub-render.test.ts` → SSR Hub fallback assertions
- `tests/github-activity.test.ts` → `githubActivitySchema` & snapshot checks
- `tests/e2e/project-hub.spec.ts` → Project Hub browser interactions
- `tests/e2e/smoke.spec.ts` → Navigation, mobile menu, GitHub Activity & 404 checks
- `tests/e2e/visual.spec.ts` → `viewports`
- `playwright.config.ts` → `webServer`

## Related documents

- [Authoring](../data/content-authoring.md)
- [Shared MCP setup](mcp.md)
