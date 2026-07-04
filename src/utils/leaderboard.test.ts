import { describe, expect, it } from "vitest";

import {
  appendLeaderboardEntry,
  createLeaderboardEntry,
  formatLeaderboardTime,
  normalizeLeaderboard,
} from "@/utils/leaderboard";

describe("leaderboard utils", () => {
  it("sorts scores by score, then level, then snake length", () => {
    const entries = normalizeLeaderboard([
      createLeaderboardEntry(6, 2, 8, "2026-07-04T08:00:00.000Z"),
      createLeaderboardEntry(8, 2, 7, "2026-07-04T08:01:00.000Z"),
      createLeaderboardEntry(8, 3, 6, "2026-07-04T08:02:00.000Z"),
    ]);

    expect(entries.map((entry) => entry.level)).toEqual([3, 2, 2]);
  });

  it("keeps only the configured number of records", () => {
    const entries = Array.from({ length: 10 }, (_, index) =>
      createLeaderboardEntry(index + 1, 1, index + 3, `2026-07-04T08:${index.toString().padStart(2, "0")}:00.000Z`),
    );

    expect(normalizeLeaderboard(entries)).toHaveLength(8);
  });

  it("adds a new record and keeps ordering", () => {
    const entries = appendLeaderboardEntry(
      [createLeaderboardEntry(4, 1, 6, "2026-07-04T08:00:00.000Z")],
      createLeaderboardEntry(9, 3, 12, "2026-07-04T08:01:00.000Z"),
    );

    expect(entries[0].score).toBe(9);
    expect(entries[1].score).toBe(4);
  });

  it("formats display time for leaderboard items", () => {
    expect(formatLeaderboardTime("2026-07-04T08:01:00.000Z")).toMatch(/\d{2}\/\d{2}/);
  });
});
