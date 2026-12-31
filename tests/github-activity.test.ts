import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DesktopGitHubActivity from "../app/views/desktop/sections/DesktopGitHubActivity";
import rawSnapshot from "../app/data/github-activity.json";
import { githubActivitySchema } from "../app/data/github-activity-schema";

describe("GitHub activity snapshot", () => {
  it("validates against githubActivitySchema", () => {
    const parsed = githubActivitySchema.parse(rawSnapshot);
    expect(parsed.username).toBe("ryantr-statinops");
    expect(parsed.weeks.length).toBeGreaterThanOrEqual(20);
    expect(parsed.totalContributions).toBeGreaterThanOrEqual(0);
    expect(parsed.recentEvents.length).toBeGreaterThan(0);
  });

  it("prerenders GitHub Activity section with heatmap and recent events", () => {
    const html = renderToStaticMarkup(createElement(DesktopGitHubActivity));
    expect(html).toContain('aria-labelledby="activity-title"');
    expect(html).toContain("GitHub Activity");
    expect(html).toContain("@ryantr-statinops");
    expect(html).toContain("Recent GitHub contribution heatmap");
    expect(html).toContain("Recent Activity");
  });
});
