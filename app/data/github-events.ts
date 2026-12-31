import type { RecentGitHubEvent } from "./github-activity-schema";

interface GitHubApiRepo {
  name?: string;
}

interface GitHubApiEventPayload {
  ref?: string;
  ref_type?: string;
  action?: string;
}

export interface GitHubApiEvent {
  id?: string | number;
  type?: string;
  repo?: GitHubApiRepo;
  payload?: GitHubApiEventPayload;
  created_at?: string;
}

/**
 * Maps a raw GitHub public event payload into a normalized RecentGitHubEvent.
 */
export function mapApiEvent(ev: unknown, fallbackUser: string): RecentGitHubEvent | null {
  if (!ev || typeof ev !== "object") return null;
  const event = ev as GitHubApiEvent;

  const id = typeof event.id === "string" || typeof event.id === "number" ? String(event.id) : null;
  const type = typeof event.type === "string" ? event.type : null;
  const repo =
    typeof event.repo?.name === "string" && event.repo.name
      ? event.repo.name
      : `${fallbackUser}/repository`;
  const createdAt = typeof event.created_at === "string" ? event.created_at : null;
  if (!id || !type || !createdAt) return null;

  const payload = event.payload ?? {};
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
        actionLabel: type.replace(/Event$/, "") || "Event",
        repo,
        repoUrl,
        summary: `Activity in ${repo}`,
        createdAt,
      };
  }
}
