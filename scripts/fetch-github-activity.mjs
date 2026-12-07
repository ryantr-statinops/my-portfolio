import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "ryantr-statinops";
const OUTPUT_PATH = resolve(process.cwd(), "app/data/github-activity.json");

function formatEvent(ev) {
  const repo = ev.repo?.name ?? `${USERNAME}/repository`;
  const repoUrl = `https://github.com/${repo}`;
  switch (ev.type) {
    case "PushEvent": {
      const branch = String(ev.payload?.ref ?? "").replace("refs/heads/", "");
      return {
        id: String(ev.id),
        type: ev.type,
        actionLabel: "Push",
        repo,
        repoUrl,
        summary: branch ? `Pushed to ${branch}` : "Pushed new commits",
        createdAt: ev.created_at,
      };
    }
    case "CreateEvent":
      return {
        id: String(ev.id),
        type: ev.type,
        actionLabel: "Create",
        repo,
        repoUrl,
        summary: `Created ${ev.payload?.ref_type ?? "repository"}${ev.payload?.ref ? ` ${ev.payload.ref}` : ""}`,
        createdAt: ev.created_at,
      };
    case "PullRequestEvent":
      return {
        id: String(ev.id),
        type: ev.type,
        actionLabel: "PR",
        repo,
        repoUrl,
        summary: `${ev.payload?.action ?? "Updated"} pull request`,
        createdAt: ev.created_at,
      };
    case "WatchEvent":
      return {
        id: String(ev.id),
        type: ev.type,
        actionLabel: "Star",
        repo,
        repoUrl,
        summary: "Starred repository",
        createdAt: ev.created_at,
      };
    default:
      return {
        id: String(ev.id),
        type: ev.type ?? "Event",
        actionLabel: String(ev.type ?? "Event").replace(/Event$/, ""),
        repo,
        repoUrl,
        summary: `Activity in ${repo}`,
        createdAt: ev.created_at,
      };
  }
}

async function main() {
  const apiHeaders = {
    "User-Agent": "my-portfolio-sync",
    Accept: "application/vnd.github+json",
  };
  if (process.env.GITHUB_TOKEN) {
    apiHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [contribRes, eventsRes] = await Promise.all([
    fetch(`https://github.com/users/${USERNAME}/contributions`, {
      headers: { "User-Agent": "my-portfolio-sync" },
    }),
    fetch(`https://api.github.com/users/${USERNAME}/events/public?per_page=8`, {
      headers: apiHeaders,
    }),
  ]);

  if (!contribRes.ok) {
    throw new Error(`Failed to fetch contributions HTML: ${contribRes.status}`);
  }
  const html = await contribRes.text();
  const events = eventsRes.ok ? await eventsRes.json() : [];

  const tooltipCounts = new Map();
  const tipRegex = /for="(contribution-day-component-[^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  for (const m of html.matchAll(tipRegex)) {
    const numMatch = m[2].match(/^(\d+)\s+contribution/);
    tooltipCounts.set(m[1], numMatch ? Number(numMatch[1]) : 0);
  }

  const dayMap = new Map();
  const cellRegex =
    /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="(contribution-day-component-(\d+)-(\d+))"[^>]*data-level="([0-4])"/g;
  for (const m of html.matchAll(cellRegex)) {
    const date = m[1];
    const id = m[2];
    const col = Number(m[4]);
    const level = Number(m[5]);
    const count = tooltipCounts.get(id) ?? 0;
    if (!dayMap.has(col)) dayMap.set(col, []);
    dayMap.get(col).push({ date, count, level });
  }

  const weeks = [...dayMap.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, days]) => days.sort((a, b) => a.date.localeCompare(b.date)));

  if (weeks.length === 0) {
    throw new Error("Parsed 0 weeks from GitHub contributions response");
  }

  const allDays = weeks.flat().sort((a, b) => a.date.localeCompare(b.date));
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const totalContributions = totalMatch
    ? Number(totalMatch[1].replace(/,/g, ""))
    : allDays.reduce((sum, day) => sum + day.count, 0);
  const activeDays = allDays.filter((day) => day.count > 0).length;

  let currentStreak = 0;
  for (let i = allDays.length - 1; i >= 0; i--) {
    if (allDays[i].count > 0) currentStreak++;
    else if (i === allDays.length - 1) continue;
    else break;
  }

  const snapshot = {
    username: USERNAME,
    profileUrl: `https://github.com/${USERNAME}`,
    updatedAt: new Date().toISOString(),
    totalContributions,
    activeDays,
    currentStreak,
    weeks,
    recentEvents: Array.isArray(events) ? events.slice(0, 5).map(formatEvent) : [],
  };

  writeFileSync(OUTPUT_PATH, JSON.stringify(snapshot, null, 2) + "\n");
  console.log(
    `Updated ${OUTPUT_PATH}: ${totalContributions} contributions, ${activeDays} active days, ${currentStreak}-day streak, ${snapshot.recentEvents.length} events`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
