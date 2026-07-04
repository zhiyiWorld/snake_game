import { Crown, Medal, Timer } from "lucide-react";

import { formatLeaderboardTime, type LeaderboardEntry } from "@/utils/leaderboard";

interface LeaderboardListProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardList({ entries }: LeaderboardListProps) {
  if (entries.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 p-4 text-sm leading-7 text-white/60">
        还没有上榜成绩。先来一局，排行榜会自动记录你的最好成绩。
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {entries.map((entry, index) => (
        <article
          key={entry.id}
          className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-100">
            {index === 0 ? (
              <Crown className="h-5 w-5 text-yellow-300" />
            ) : (
              <Medal className="h-5 w-5 text-cyan-200/80" />
            )}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl uppercase tracking-[0.18em] text-white">#{index + 1}</span>
              <span className="text-sm text-white/68">长度 {entry.snakeLength} / Lv {entry.level}</span>
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/45">
              <Timer className="h-3.5 w-3.5" />
              {formatLeaderboardTime(entry.playedAt)}
            </div>
          </div>
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.3em] text-white/45">分数</p>
            <p className="font-display text-2xl uppercase tracking-[0.18em] text-lime-200">{entry.score}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
