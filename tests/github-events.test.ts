import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const hookState = vi.hoisted(() => ({
  states: [] as unknown[],
  index: 0,
  effects: [] as Array<() => void | (() => void)>,
  cleanups: [] as Array<void | (() => void)>,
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
  useEffect: (fn: () => void | (() => void)) => {
    hookState.effects.push(fn);
  },
}));

import { mapApiEvent } from "../app/data/github-events";
import { githubSnapshot, useGitHubEvents } from "../app/hooks/useGitHubEvents";

function createMemoryStorage() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
}

function runHook() {
  hookState.states = [];
  hookState.index = 0;
  hookState.effects = [];
  hookState.cleanups = [];
  useGitHubEvents();
  for (const effect of hookState.effects) {
    hookState.cleanups.push(effect());
  }
  return () => hookState.states[0] as ReturnType<typeof useGitHubEvents>;
}

async function flushMicrotasks() {
  await Promise.resolve();
  await Promise.resolve();
  await Promise.resolve();
}

describe("mapApiEvent", () => {
  it("normalizes all supported event types and falls back on missing optional fields", () => {
    expect(mapApiEvent(null, "ryantr-statinops")).toBeNull();
    expect(mapApiEvent({ id: "1", type: "PushEvent" }, "ryantr-statinops")).toBeNull();

    expect(
      mapApiEvent({ id: 1, type: "PushEvent", payload: {}, created_at: "2026-06-01T00:00:00Z" }, "ryantr-statinops"),
    ).toEqual({
      id: "1",
      type: "PushEvent",
      actionLabel: "Push",
      repo: "ryantr-statinops/repository",
      repoUrl: "https://github.com/ryantr-statinops/repository",
      summary: "Pushed new commits",
      createdAt: "2026-06-01T00:00:00Z",
    });

    expect(
      mapApiEvent({ id: "2", type: "CreateEvent", repo: { name: "o/r" }, created_at: "2026-06-01T00:00:00Z" }, "u"),
    ).toMatchObject({ actionLabel: "Create", summary: "Created repository" });

    expect(
      mapApiEvent({ id: "3", type: "PullRequestEvent", repo: { name: "o/r" }, created_at: "2026-06-01T00:00:00Z" }, "u"),
    ).toMatchObject({ actionLabel: "PR", summary: "Updated pull request" });

    expect(
      mapApiEvent({ id: "4", type: "WatchEvent", repo: { name: "o/r" }, created_at: "2026-06-01T00:00:00Z" }, "u"),
    ).toMatchObject({ actionLabel: "Star", summary: "Starred repository" });

    expect(
      mapApiEvent({ id: "5", type: "Event", repo: { name: "o/r" }, created_at: "2026-06-01T00:00:00Z" }, "u"),
    ).toMatchObject({ actionLabel: "Event", summary: "Activity in o/r" });
  });
});

describe("useGitHubEvents and API event mapping", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-01T00:00:00.000Z"));
    vi.stubGlobal("sessionStorage", createMemoryStorage());
  });

  afterEach(() => {
    for (const cleanup of hookState.cleanups) {
      if (typeof cleanup === "function") cleanup();
    }
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("maps PushEvent, CreateEvent, PullRequestEvent, WatchEvent, unknown types, and filters invalid items", async () => {
    const apiEvents = [
      {
        id: 101,
        type: "PushEvent",
        repo: { name: "ryantr-statinops/my-portfolio" },
        payload: { ref: "refs/heads/main" },
        created_at: "2026-06-01T00:00:00Z",
      },
      {
        id: "102",
        type: "CreateEvent",
        repo: { name: "ryantr-statinops/lab" },
        payload: { ref_type: "branch", ref: "feat/qa" },
        created_at: "2026-05-31T12:00:00Z",
      },
      {
        id: "103",
        type: "PullRequestEvent",
        repo: { name: "ryantr-statinops/lab" },
        payload: { action: "opened" },
        created_at: "2026-05-30T12:00:00Z",
      },
      {
        id: "104",
        type: "WatchEvent",
        repo: { name: "ryantr-statinops/starred" },
        created_at: "2026-05-29T12:00:00Z",
      },
      {
        id: "105",
        type: "IssuesEvent",
        repo: { name: "ryantr-statinops/lab" },
        created_at: "2026-05-28T12:00:00Z",
      },
      {
        id: null,
        type: "PushEvent",
        created_at: "2026-05-27T12:00:00Z",
      },
    ];

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => apiEvents,
    });
    vi.stubGlobal("fetch", fetchMock);

    const getEvents = runHook();
    await flushMicrotasks();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(getEvents()).toEqual([
      {
        id: "101",
        type: "PushEvent",
        actionLabel: "Push",
        repo: "ryantr-statinops/my-portfolio",
        repoUrl: "https://github.com/ryantr-statinops/my-portfolio",
        summary: "Pushed to main",
        createdAt: "2026-06-01T00:00:00Z",
      },
      {
        id: "102",
        type: "CreateEvent",
        actionLabel: "Create",
        repo: "ryantr-statinops/lab",
        repoUrl: "https://github.com/ryantr-statinops/lab",
        summary: "Created branch feat/qa",
        createdAt: "2026-05-31T12:00:00Z",
      },
      {
        id: "103",
        type: "PullRequestEvent",
        actionLabel: "PR",
        repo: "ryantr-statinops/lab",
        repoUrl: "https://github.com/ryantr-statinops/lab",
        summary: "opened pull request",
        createdAt: "2026-05-30T12:00:00Z",
      },
      {
        id: "104",
        type: "WatchEvent",
        actionLabel: "Star",
        repo: "ryantr-statinops/starred",
        repoUrl: "https://github.com/ryantr-statinops/starred",
        summary: "Starred repository",
        createdAt: "2026-05-29T12:00:00Z",
      },
      {
        id: "105",
        type: "IssuesEvent",
        actionLabel: "Issues",
        repo: "ryantr-statinops/lab",
        repoUrl: "https://github.com/ryantr-statinops/lab",
        summary: "Activity in ryantr-statinops/lab",
        createdAt: "2026-05-28T12:00:00Z",
      },
    ]);
  });

  it("caches fetched events in sessionStorage for 15 minutes and refetches after TTL", async () => {
    const firstPayload = [
      {
        id: "201",
        type: "PushEvent",
        repo: { name: "ryantr-statinops/first" },
        payload: {},
        created_at: "2026-06-01T00:00:00Z",
      },
    ];
    const secondPayload = [
      {
        id: "202",
        type: "WatchEvent",
        repo: { name: "ryantr-statinops/second" },
        created_at: "2026-06-01T00:16:00Z",
      },
    ];

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: async () => firstPayload })
      .mockResolvedValueOnce({ ok: true, json: async () => secondPayload });
    vi.stubGlobal("fetch", fetchMock);

    const firstRun = runHook();
    await flushMicrotasks();
    expect(firstRun()[0].id).toBe("201");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(14 * 60 * 1000);
    const cachedRun = runHook();
    await flushMicrotasks();
    expect(cachedRun()[0].id).toBe("201");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(2 * 60 * 1000);
    const expiredRun = runHook();
    await flushMicrotasks();
    expect(expiredRun()[0].id).toBe("202");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("falls back to static snapshot on 403 rate-limit or offline fetch error", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 403, json: async () => ({ message: "rate limit" }) })
      .mockRejectedValueOnce(new Error("Network offline"));
    vi.stubGlobal("fetch", fetchMock);

    const rateLimited = runHook();
    await flushMicrotasks();
    expect(rateLimited()).toEqual(githubSnapshot.recentEvents);

    const offline = runHook();
    await flushMicrotasks();
    expect(offline()).toEqual(githubSnapshot.recentEvents);
  });
});
