import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const hookState = vi.hoisted(() => ({
  states: [] as unknown[],
  index: 0,
}));

vi.mock("react", () => ({
  useState: (initial: unknown) => {
    const idx = hookState.index++;
    if (!(idx in hookState.states)) {
      hookState.states[idx] = typeof initial === "function" ? (initial as () => unknown)() : initial;
    }
    const setState = (next: unknown) => {
      hookState.states[idx] =
        typeof next === "function" ? (next as (prev: unknown) => unknown)(hookState.states[idx]) : next;
    };
    return [hookState.states[idx], setState];
  },
  useEffect: () => {},
  useMemo: <T,>(fn: () => T) => fn(),
}));

import { useProjectCatalog } from "../app/hooks/useProjectCatalog";
import { fixtureProjects } from "./fixtures/projects";

function createHookRunner() {
  hookState.states = [];
  hookState.index = 0;
  return () => {
    hookState.index = 0;
    return useProjectCatalog(fixtureProjects);
  };
}

describe("useProjectCatalog keyword search", () => {
  beforeEach(() => {
    hookState.states = [];
    hookState.index = 0;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("filters by title, description, and stack case-insensitively and combines with category", () => {
    const renderHook = createHookRunner();
    let catalog = renderHook();
    expect(catalog.visible.map((p) => p.id)).toEqual(["data-first", "software-first", "software-later"]);

    catalog.setSearchQuery("  python ");
    catalog = renderHook();
    expect(catalog.visible.map((p) => p.id)).toEqual(["data-first"]);
    expect(catalog.selected?.id).toBe("data-first");

    catalog.setSearchQuery("later software");
    catalog = renderHook();
    expect(catalog.visible.map((p) => p.id)).toEqual(["software-later"]);

    catalog.setSearchQuery("go");
    catalog = renderHook();
    expect(catalog.visible.map((p) => p.id)).toEqual(["software-first"]);

    catalog.selectCategory("data-engineering");
    catalog = renderHook();
    expect(catalog.visible).toEqual([]);
    expect(catalog.selected).toBeNull();
  });
});
