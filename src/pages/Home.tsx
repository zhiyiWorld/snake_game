import {
  Hand,
  Gauge,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  Waves,
  Zap,
} from "lucide-react";

import { ControlButton } from "@/components/ControlButton";
import { DirectionPad } from "@/components/DirectionPad";
import { GameOverlay } from "@/components/GameOverlay";
import { Keycap } from "@/components/Keycap";
import { LeaderboardList } from "@/components/LeaderboardList";
import { Panel } from "@/components/Panel";
import { SnakeCanvas } from "@/components/SnakeCanvas";
import { StatCard } from "@/components/StatCard";
import { useSnakeAudio } from "@/hooks/useSnakeAudio";
import { useSnakeControls } from "@/hooks/useSnakeControls";
import { useSnakeLoop } from "@/hooks/useSnakeLoop";
import { useSnakeTouchControls } from "@/hooks/useSnakeTouchControls";
import { useSnakeStore } from "@/store/useSnakeStore";
import { SPEED_PRESETS, getStatusLabel, getStatusMessage } from "@/utils/snake";

export default function Home() {
  const status = useSnakeStore((state) => state.status);
  const snake = useSnakeStore((state) => state.snake);
  const food = useSnakeStore((state) => state.food);
  const direction = useSnakeStore((state) => state.direction);
  const score = useSnakeStore((state) => state.score);
  const highScore = useSnakeStore((state) => state.highScore);
  const level = useSnakeStore((state) => state.level);
  const speedMs = useSnakeStore((state) => state.speedMs);
  const selectedSpeedMs = useSnakeStore((state) => state.selectedSpeedMs);
  const soundEnabled = useSnakeStore((state) => state.soundEnabled);
  const leaderboard = useSnakeStore((state) => state.leaderboard);
  const startGame = useSnakeStore((state) => state.startGame);
  const restartGame = useSnakeStore((state) => state.restartGame);
  const pauseGame = useSnakeStore((state) => state.pauseGame);
  const resumeGame = useSnakeStore((state) => state.resumeGame);
  const setDirection = useSnakeStore((state) => state.setDirection);
  const setSelectedSpeedMs = useSnakeStore((state) => state.setSelectedSpeedMs);
  const toggleSound = useSnakeStore((state) => state.toggleSound);

  useSnakeLoop();
  useSnakeControls();
  useSnakeAudio();
  const { handleTouchEnd, handleTouchMove, handleTouchStart } = useSnakeTouchControls();

  const statusLabel = getStatusLabel(status);
  const statusMessage = getStatusMessage(status, score, level);
  const heroAction =
    status === "running"
      ? { label: "暂停游戏", onClick: pauseGame }
      : status === "paused"
        ? { label: "继续游戏", onClick: resumeGame }
        : { label: "开始游戏", onClick: startGame };

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,238,255,0.16),transparent_24%),radial-gradient(circle_at_80%_0%,rgba(255,72,176,0.2),transparent_28%),linear-gradient(160deg,#04050d_0%,#07152f_50%,#020307_100%)]" />
      <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-6">
        <header className="grid gap-5 rounded-[36px] border border-white/10 bg-white/6 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-5">
            <p className="text-[11px] uppercase tracking-[0.55em] text-cyan-200/80">Snake Game / Neon Run</p>
            <div className="space-y-4">
              <h1 className="max-w-3xl font-display text-5xl uppercase leading-none tracking-[0.22em] text-white sm:text-6xl">
                霓虹贪吃蛇
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
                经典玩法配上高对比街机舞台。你需要吃掉鸡蛋补给，不断提速，直到自己的节奏彻底失控。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ControlButton isActive onClick={heroAction.onClick}>
                <span className="inline-flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  {heroAction.label}
                </span>
              </ControlButton>
              <ControlButton onClick={restartGame}>
                <span className="inline-flex items-center gap-2">
                  <RotateCcw className="h-4 w-4" />
                  重新开始
                </span>
              </ControlButton>
              <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/8 px-4 py-3 text-sm uppercase tracking-[0.2em] text-cyan-100">
                当前状态：{statusLabel}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <StatCard label="本局分数" value={score} accent="#67ff83" icon={Zap} />
            <StatCard label="历史最高" value={highScore} accent="#ffdc5c" icon={Trophy} />
            <StatCard label="当前速度" value={`${speedMs}ms`} accent="#57dbff" icon={Gauge} />
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Panel title="主游戏区" eyebrow="Live Board" className="p-4 sm:p-6">
            <div
              className="relative touch-none"
              onTouchEnd={handleTouchEnd}
              onTouchMove={handleTouchMove}
              onTouchStart={handleTouchStart}
            >
              <SnakeCanvas snake={snake} food={food} score={score} status={status} direction={direction} />
              <GameOverlay
                status={status}
                score={score}
                highScore={highScore}
                onStart={startGame}
                onResume={resumeGame}
                onRestart={restartGame}
              />
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-cyan-300/18 bg-cyan-300/8 px-4 py-3 text-sm leading-7 text-cyan-50/88">
              <Hand className="h-4 w-4 shrink-0 text-cyan-200" />
              <span>移动端可直接在棋盘上滑动切换方向，保留按钮操作作为辅助。</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/55">蛇身长度</p>
                <p className="mt-3 font-display text-3xl uppercase tracking-[0.18em] text-white">{snake.length}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/55">当前等级</p>
                <p className="mt-3 font-display text-3xl uppercase tracking-[0.18em] text-lime-200">Lv {level}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/55">状态提示</p>
                <p className="mt-3 text-sm leading-7 text-white/72">{statusMessage}</p>
              </div>
            </div>
          </Panel>

          <div className="grid gap-6">
            <Panel title="控制台" eyebrow="Control Room">
              <div className="grid grid-cols-2 gap-3">
                <ControlButton isActive={status === "running"} onClick={status === "running" ? pauseGame : startGame}>
                  {status === "running" ? "暂停" : "开始"}
                </ControlButton>
                <ControlButton isActive={status === "paused"} onClick={resumeGame}>
                  继续
                </ControlButton>
                <ControlButton onClick={restartGame}>重开</ControlButton>
                <ControlButton isActive={soundEnabled} onClick={toggleSound}>
                  <span className="inline-flex items-center gap-2">
                    {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    {soundEnabled ? "音效开" : "音效关"}
                  </span>
                </ControlButton>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/55">速度档位</p>
                <div className="grid grid-cols-3 gap-3">
                  {SPEED_PRESETS.map((preset) => (
                    <ControlButton
                      key={preset.value}
                      isActive={selectedSpeedMs === preset.value}
                      onClick={() => setSelectedSpeedMs(preset.value)}
                    >
                      {preset.label}
                    </ControlButton>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[11px] uppercase tracking-[0.35em] text-white/55">方向控制</p>
                <DirectionPad onMove={setDirection} />
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-7 text-white/68">
                在手机上，可以直接在棋盘上向上、下、左、右滑动；方向键区域更适合作为补充微调。
              </div>
            </Panel>

            <Panel title="排行榜" eyebrow="Leaderboard">
              <div className="space-y-3">
                <p className="text-sm leading-7 text-white/68">
                  排行榜保存在当前浏览器本地，会记录每局的得分、到达等级和蛇身长度。
                </p>
                <LeaderboardList entries={leaderboard} />
              </div>
            </Panel>

            <Panel title="规则与键位" eyebrow="Guide">
              <div className="space-y-4 text-sm leading-7 text-white/72">
                <p>吃到鸡蛋就会加分并增长长度，每累计 5 分自动提升一级，移动节奏也会进一步压缩。</p>
                <p>如果头部撞到边界或自己的身体，本局立即结束。最高分会保存在浏览器本地。</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-white/55">移动</p>
                  <div className="flex flex-wrap gap-2">
                    <Keycap label="W" />
                    <Keycap label="A" />
                    <Keycap label="S" />
                    <Keycap label="D" />
                    <Keycap label="↑" />
                    <Keycap label="↓" />
                    <Keycap label="←" />
                    <Keycap label="→" />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-3 text-[11px] uppercase tracking-[0.35em] text-white/55">功能</p>
                  <div className="flex flex-wrap gap-2">
                    <Keycap label="空格" />
                    <Keycap label="Enter" />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/68">空格开始/暂停，Enter 直接重开。</p>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-300/18 bg-cyan-300/8 p-4">
                <div className="flex items-center gap-3">
                  <Waves className="h-5 w-5 text-cyan-200" />
                  <p className="text-sm uppercase tracking-[0.22em] text-cyan-100">视觉方向</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  这一版走的是深夜街机厅风格：冷蓝网格、带表情的蛇头、分节蛇身和发光鸡蛋，让经典玩法更有舞台感。
                </p>
              </div>
            </Panel>
          </div>
        </section>
      </div>
    </main>
  );
}
