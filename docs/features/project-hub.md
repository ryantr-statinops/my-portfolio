# Project Hub

[Documentation index](../README.md) · [Section index](README.md)

Editorial Index project browser (`Option 1 Editorial Index`) with `Featured Work` lookbook accordion, category filtering, and synchronized mask reveal.

## Scope & Invariants

- **Catalog Source**: Reads `projects` (`app/data/projects.ts`), validated at import time by `projectCatalogSchema`.
- **Container Width**: `max-w-3xl` aligned with surrounding editorial sections.
- **No Detail Routes**: Selecting a project updates the adjacent/inline overview panel; deep details live in linked GitHub repositories.

## Behavior & Layout

- **Featured Work Accordion**: Renders a 3-row lookbook accordion without numeric prefixes (`01–03`), with smooth `400ms` grid-row expansion/collapse.
- **Category Tabs**: Filters projects across `Software Engineering`, `Data Engineering`, `AI Engineering`, and `Other` using `projectsForCategory` and `resolveSelectedProject` (`app/data/project-hub.ts`).
- **List & Active Indicator**: Project selector buttons (`[data-project-select]`) omit `<ProjectStatusBadge />` inside the list to keep rows clean; a sliding vertical active indicator (`420ms`) tracks the selected item (`listInnerRef`).
- **Dior Lookbook Mask Reveal**: Detail panel transitions use `animate-editorial-mask` and `animate-editorial-rise` (`baseDelayMs = 420` when switching projects).
- **Mobile Sizing**: Uses adaptive height (`max-h-[min(260px,40svh)]`) to prevent cramped scrolling on small viewports.
- **Status Badges**: `<ProjectStatusBadge />` renders editorial lifecycle status (`Pending`, `Building`, `Active`, `Paused`, `Completed`, `Archived`) inside the overview panel.

## Source references

- `app/components/sections/ProjectHub.tsx` → `ProjectHub`, `ProjectOverviewPanel`
- `app/components/ProjectStatusBadge.tsx` → `PROJECT_STATUS`, `ProjectStatusBadge`
- `app/data/project-hub.ts` → `ProjectCategory`, `projectsForCategory`, `resolveSelectedProject`
- `src/lib/constants.ts` → `CATEGORY_IDS`, `CATEGORY_MAP`

## Related documents

- [Project overview schema](../data/project-schema.md)
- [Project overview authoring](../data/content-authoring.md)
- [Testing and visual baselines](../development/testing.md)
