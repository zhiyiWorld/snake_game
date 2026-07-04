export const LEADERBOARD_LIMIT = 8;

export interface LeaderboardEntry {
  id: string;
  score: number;
  level: number;
  snakeLength: number;
  playedAt: string;
}

export function createLeaderboardEntry(
  score: number,
  level: number,
  snakeLength: number,
  playedAt = new Date().toISOString(),
): LeaderboardEntry {
  return {
    id: `${playedAt}-${score}-${snakeLength}`,
    score,
    level,
    snakeLength,
    playedAt,
  };
}

export function normalizeLeaderboard(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return entries
    .slice()
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score;
      }

      if (right.level !== left.level) {
        return right.level - left.level;
      }

      return right.snakeLength - left.snakeLength;
    })
    .slice(0, LEADERBOARD_LIMIT);
}

export function appendLeaderboardEntry(
  entries: LeaderboardEntry[],
  nextEntry: LeaderboardEntry,
): LeaderboardEntry[] {
  return normalizeLeaderboard([...entries, nextEntry]);
}

export function formatLeaderboardTime(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
