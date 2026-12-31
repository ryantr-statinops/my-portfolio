import { useEffect, useState, useSyncExternalStore } from "react";
import rawSnapshot from "../data/github-activity.json";
import {
  githubActivitySchema,
  recentEventSchema,
  type RecentGitHubEvent,
} from "../data/github-activity-schema";
import { mapApiEvent } from "../data/github-events";

export const githubSnapshot = githubActivitySchema.parse(rawSnapshot);
export const recentWeeks = githubSnapshot.weeks.slice(-30);

const EVENTS_CACHE_KEY = "gh_recent_events_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

const emptySubscribe = () => () => {};

/**
 * Returns `false` during SSR/prerender and the initial hydration pass, then `true` on client.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

/**
 * Formats an ISO timestamp deterministically during initial render and as a relative
 * label once hydrated on the client.
 */
export function formatRelativeDate(isoDate: string, isHydrated: boolean): string {
  const timestamp = Date.parse(isoDate);
  if (Number.isNaN(timestamp)) return isoDate;
  if (!isHydrated) {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(timestamp));
  }
  const diffDays = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "1d ago";
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(timestamp));
}
/**
 * Fetches recent public GitHub events with sessionStorage caching, falling back to static snapshot.
 */
export function useGitHubEvents(): RecentGitHubEvent[] {
  const [recentEvents, setRecentEvents] = useState<RecentGitHubEvent[]>(githubSnapshot.recentEvents);

  useEffect(() => {
    try {
      const cachedRaw = sessionStorage.getItem(EVENTS_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw) as { fetchedAt?: unknown; events?: unknown };
        if (typeof cached?.fetchedAt === "number" && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
          const parsed = recentEventSchema.array().safeParse(cached.events);
          if (parsed.success && parsed.data.length > 0) {
            setRecentEvents(parsed.data);
            return;
          }
        }
      }
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController();
    fetch(`https://api.github.com/users/${githubSnapshot.username}/events/public?per_page=5`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const mapped = data
          .slice(0, 5)
          .map((item) => mapApiEvent(item, githubSnapshot.username))
          .filter((item): item is RecentGitHubEvent => Boolean(item));
        const parsed = recentEventSchema.array().safeParse(mapped);
        if (parsed.success && parsed.data.length > 0) {
          setRecentEvents(parsed.data);
          try {
            sessionStorage.setItem(
              EVENTS_CACHE_KEY,
              JSON.stringify({ fetchedAt: Date.now(), events: parsed.data })
            );
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        // Keep static snapshot on offline or rate-limit
      });

    return () => controller.abort();
  }, []);

  return recentEvents;
}
