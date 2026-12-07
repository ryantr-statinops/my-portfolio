import { z } from "zod";

export const contributionDaySchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  count: z.number().int().min(0),
  level: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
});

export const recentEventSchema = z.object({
  id: z.string().min(1),
  type: z.string().min(1),
  actionLabel: z.string().min(1),
  repo: z.string().min(1),
  repoUrl: z.string().url(),
  summary: z.string().min(1),
  createdAt: z.string().min(1),
});

export const githubActivitySchema = z.object({
  username: z.string().min(1),
  profileUrl: z.string().url(),
  updatedAt: z.string().min(1),
  totalContributions: z.number().int().min(0),
  activeDays: z.number().int().min(0),
  currentStreak: z.number().int().min(0),
  weeks: z.array(z.array(contributionDaySchema)).min(1),
  recentEvents: z.array(recentEventSchema),
});

export type ContributionDay = z.infer<typeof contributionDaySchema>;
export type RecentGitHubEvent = z.infer<typeof recentEventSchema>;
export type GitHubActivitySnapshot = z.infer<typeof githubActivitySchema>;
