import { ControlButton } from "@/components/ControlButton";
import type { GameStatus } from "@/utils/snake";

interface GameOverlayProps {
  status: GameStatus;
  score: number;
  highScore: number;
  onStart: () => void;
  onResume: () => void;
  onRestart: () => void;
}

export function GameOverlay({
  status,
  score,
  highScore,
  onStart,
  onResume,
  onRestart,
}: GameOverlayProps) {
  if (status === "running") {
    return null;
  }

  const copy =
    status === "idle"
      ? {
          eyebrow: "Neon Arcade",
          title: "准备启动",
          description: "吃掉能量果实，避开边界与自身。空格可开始或暂停，方向键和 WASD 都能控制。",
          action: { label: "开始游戏", onClick: onStart },
        }
      : status === "paused"
        ? {
            eyebrow: "System Hold",
            title: "节奏暂停",
            description: "棋盘已冻结，继续即可回到当前局面。",
            action: { label: "继续冲刺", onClick: onResume },
          }
        : {
            eyebrow: "Run Ended",
            title: "撞上边界",
            description: `本局得分 ${score}，历史最高 ${highScore}。重新开始后会立即回到第一段节奏。`,
            action: { label: "立即重开", onClick: onRestart },
          };

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#050816]/70 p-6 backdrop-blur-md">
      <div className="max-w-sm rounded-[28px] border border-white/15 bg-[#0d1431]/90 p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        <p className="text-[11px] uppercase tracking-[0.45em] text-cyan-200/80">{copy.eyebrow}</p>
        <h3 className="mt-4 font-display text-3xl uppercase tracking-[0.24em] text-white">{copy.title}</h3>
        <p className="mt-4 text-sm leading-7 text-white/68">{copy.description}</p>
        <div className="mt-6">
          <ControlButton className="w-full justify-center" isActive onClick={copy.action.onClick}>
            {copy.action.label}
          </ControlButton>
        </div>
      </div>
    </div>
  );
}
