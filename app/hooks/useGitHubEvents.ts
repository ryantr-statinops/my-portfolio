import { useEffect, useState } from "react";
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
