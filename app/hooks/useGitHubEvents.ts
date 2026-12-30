import { useEffect, useState } from "react";
import rawSnapshot from "../data/github-activity.json";
import {
  githubActivitySchema,
  type RecentGitHubEvent,
} from "../data/github-activity-schema";

export const githubSnapshot = githubActivitySchema.parse(rawSnapshot);
export const recentWeeks = githubSnapshot.weeks.slice(-30);

const EVENTS_CACHE_KEY = "gh_recent_events_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

function mapApiEvent(ev: Record<string, unknown>, fallbackUser: string): RecentGitHubEvent | null {
  const id = typeof ev.id === "string" || typeof ev.id === "number" ? String(ev.id) : null;
  const type = typeof ev.type === "string" ? ev.type : null;
  const repoObj = ev.repo as { name?: string } | undefined;
  const repo = typeof repoObj?.name === "string" ? repoObj.name : `${fallbackUser}/repository`;
  const createdAt = typeof ev.created_at === "string" ? ev.created_at : null;
  if (!id || !type || !createdAt) return null;

  const payload = (ev.payload as Record<string, unknown> | undefined) ?? {};
  const repoUrl = `https://github.com/${repo}`;

  switch (type) {
    case "PushEvent": {
      const branch = typeof payload.ref === "string" ? payload.ref.replace("refs/heads/", "") : "";
      return {
        id,
        type,
        actionLabel: "Push",
        repo,
        repoUrl,
        summary: branch ? `Pushed to ${branch}` : "Pushed new commits",
        createdAt,
      };
    }
    case "CreateEvent":
      return {
        id,
        type,
        actionLabel: "Create",
        repo,
        repoUrl,
        summary: `Created ${typeof payload.ref_type === "string" ? payload.ref_type : "repository"}${
          typeof payload.ref === "string" && payload.ref ? ` ${payload.ref}` : ""
        }`,
        createdAt,
      };
    case "PullRequestEvent":
      return {
        id,
        type,
        actionLabel: "PR",
        repo,
        repoUrl,
        summary: `${typeof payload.action === "string" ? payload.action : "Updated"} pull request`,
        createdAt,
      };
    case "WatchEvent":
      return {
        id,
        type,
        actionLabel: "Star",
        repo,
        repoUrl,
        summary: "Starred repository",
        createdAt,
      };
    default:
      return {
        id,
        type,
        actionLabel: type.replace(/Event$/, ""),
        repo,
        repoUrl,
        summary: `Activity in ${repo}`,
        createdAt,
      };
  }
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
        const cached = JSON.parse(cachedRaw) as { fetchedAt: number; events: RecentGitHubEvent[] };
        if (Date.now() - cached.fetchedAt < CACHE_TTL_MS && Array.isArray(cached.events) && cached.events.length > 0) {
          setRecentEvents(cached.events);
          return;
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
          .map((item) => mapApiEvent(item as Record<string, unknown>, githubSnapshot.username))
          .filter((item): item is RecentGitHubEvent => Boolean(item));
        if (mapped.length > 0) {
          setRecentEvents(mapped);
          try {
            sessionStorage.setItem(EVENTS_CACHE_KEY, JSON.stringify({ fetchedAt: Date.now(), events: mapped }));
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
