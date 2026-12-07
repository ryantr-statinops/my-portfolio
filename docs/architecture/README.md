# Architecture

[Documentation index](../README.md)

Follow JSON overviews from import-time validation to the static page and browser state.

## Contents

- [System map](#system-map)
- [Boundaries](#boundaries)
- [Pages](#pages)
- [Source references](#source-references)
- [Related documents](#related-documents)

## System map

```mermaid
flowchart TD
  JSON[Project JSON] --> ZOD[Zod validation]
  ZOD --> HOME[Home route]
  HOME --> HUB[Project Hub]
  HUB --> STATIC[Prerendered overview articles]
  STATIC --> PAGES[GitHub Pages artifact]
  PAGES --> HYDRATE[Browser hydration]
  HYDRATE --> PANEL[Category list and overview panel]
  PANEL --> REPO[External GitHub repository]
```

## Boundaries

root.tsx owns the HTML document, assets, metadata and SiteShell around the outlet. SiteShell owns navigation, shared footer, background media and reveal behavior. Home passes parsed project records into ProjectHub. Filtering and selection helpers are pure functions.

The project catalog is imported and validated at build time (`projects.ts`). `GitHubActivity` also ships a build-time validated snapshot (`github-activity.json`) and performs an optional client-side REST refresh cached in `sessionStorage`. No secret is required. Static fallbacks expose content before JavaScript hydrates interactive controls.

## Pages

- [Routing](routing.md)
- [Rendering and artifacts](rendering.md)

## Source references

- `app/root.tsx` → `App`, `Layout`, `meta`, `links`
- `app/data/projects.ts` → `projects`
- `app/data/project-hub.ts` → `projectsForCategory`, `resolveSelectedProject`
- `app/data/github-activity-schema.ts` → `githubActivitySchema`

## Related documents

- [Source map](../reference/code-map.md)
