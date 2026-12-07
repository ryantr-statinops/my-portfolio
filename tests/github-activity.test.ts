import { describe, expect, it } from "vitest";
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
});
