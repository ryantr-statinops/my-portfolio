# Data

[Documentation index](../README.md)

Validated JSON catalogs, Zod schemas, authoring rules, and automated data sync pipelines.

## Contents

- [Pages](#pages)
- [Source references](#source-references)
- [Related documents](#related-documents)

## Pages

- [Project overview authoring](content-authoring.md) — Rules for adding and maintaining records in `app/data/projects.json`.
- [Project overview schema](project-schema.md) — Zod constraints, lifecycle statuses, and repository URL validation.
- [GitHub activity schema](github-activity-schema.md) — `githubActivitySchema`, `app/data/github-activity.json`, `scripts/fetch-github-activity.mjs`, and `sync-github-activity.yml`.

## Source references

- `app/data/projects.ts` → `projects`
- `app/data/project-schema.ts` → `projectCatalogSchema`
- `app/data/github-activity-schema.ts` → `githubActivitySchema`

## Related documents

- [Project Hub](../features/project-hub.md)
- [GitHub Activity](../features/github-activity.md)
