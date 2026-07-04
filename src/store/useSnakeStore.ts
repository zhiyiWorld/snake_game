import { create } from "zustand";

import {
  advanceGame,
  createGameSnapshot,
  getInitialFood,
  getInitialSnake,
  getLevel,
  getSpeedMs,
  isOppositeDirection,
  type Direction,
  type GameEvent,
  type GameStatus,
} from "@/utils/snake";
import {
  appendLeaderboardEntry,
  createLeaderboardEntry,
  normalizeLeaderboard,
  type LeaderboardEntry,
} from "@/utils/leaderboard";

const STORAGE_KEYS = {
  highScore: "snake.highScore",
  selectedSpeedMs: "snake.speedMs",
  soundEnabled: "snake.soundEnabled",
  leaderboard: "snake.leaderboard",
} as const;

interface SnakeStore {
  status: GameStatus;
  snake: ReturnType<typeof getInitialSnake>;
  food: ReturnType<typeof getInitialFood>;
  direction: Direction;
  queuedDirection: Direction | null;
  score: number;
  highScore: number;
  level: number;
  speedMs: number;
  selectedSpeedMs: number;
  soundEnabled: boolean;
  leaderboard: LeaderboardEntry[];
  lastEvent: GameEvent | null;
  eventVersion: number;
  startGame: () => void;
  restartGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  togglePause: () => void;
  setDirection: (direction: Direction) => void;
  setSelectedSpeedMs: (speedMs: number) => void;
  toggleSound: () => void;
  tick: () => void;
}

function readNumber(key: string, fallback: number): number {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function readBoolean(key: string, fallback: boolean): boolean {
  if (typeof window === "undefined") return fallback;
  const raw = window.localStorage.getItem(key);
  if (raw === null) return fallback;
  return raw === "true";
}

function writeStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, value);
}

function readLeaderboard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEYS.leaderboard);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    return normalizeLeaderboard(parsed);
  } catch {
    return [];
  }
}

function createBaseState() {
  const selectedSpeedMs = readNumber(STORAGE_KEYS.selectedSpeedMs, 145);
  return {
    status: "idle" as GameStatus,
    snake: getInitialSnake(),
    food: getInitialFood(),
    direction: "right" as Direction,
    queuedDirection: null,
    score: 0,
    highScore: readNumber(STORAGE_KEYS.highScore, 0),
    level: 1,
    speedMs: selectedSpeedMs,
    selectedSpeedMs,
    soundEnabled: readBoolean(STORAGE_KEYS.soundEnabled, true),
    leaderboard: readLeaderboard(),
    lastEvent: null,
    eventVersion: 0,
  };
}

function pushEvent(eventVersion: number, lastEvent: GameEvent) {
  return {
    lastEvent,
    eventVersion: eventVersion + 1,
  };
}

export const useSnakeStore = create<SnakeStore>((set, get) => ({
  ...createBaseState(),
  startGame: () => {
    const state = get();
    const snapshot = createGameSnapshot(state.selectedSpeedMs);
    set({
      status: "running",
      snake: snapshot.snake,
      food: snapshot.food,
      direction: snapshot.direction,
      queuedDirection: snapshot.queuedDirection,
      score: snapshot.score,
      level: snapshot.level,
      speedMs: snapshot.speedMs,
      highScore: state.highScore,
      soundEnabled: state.soundEnabled,
      selectedSpeedMs: state.selectedSpeedMs,
      leaderboard: state.leaderboard,
      ...pushEvent(state.eventVersion, "start"),
    });
  },
  restartGame: () => {
    const state = get();
    const snapshot = createGameSnapshot(state.selectedSpeedMs);
    set({
      status: "running",
      snake: snapshot.snake,
      food: snapshot.food,
      direction: snapshot.direction,
      queuedDirection: snapshot.queuedDirection,
      score: snapshot.score,
      level: snapshot.level,
      speedMs: snapshot.speedMs,
      highScore: state.highScore,
      soundEnabled: state.soundEnabled,
      selectedSpeedMs: state.selectedSpeedMs,
      leaderboard: state.leaderboard,
      ...pushEvent(state.eventVersion, "reset"),
    });
  },
  pauseGame: () => {
    const state = get();
    if (state.status !== "running") return;
    set({
      status: "paused",
      ...pushEvent(state.eventVersion, "pause"),
    });
  },
  resumeGame: () => {
    const state = get();
    if (state.status !== "paused") return;
    set({
      status: "running",
      ...pushEvent(state.eventVersion, "resume"),
    });
  },
  togglePause: () => {
    const { status, pauseGame, resumeGame, startGame } = get();
    if (status === "idle" || status === "gameover") {
      startGame();
      return;
    }

    if (status === "running") {
      pauseGame();
      return;
    }

    resumeGame();
  },
  setDirection: (direction) => {
    set((state) => {
      if (state.status === "gameover") {
        return {};
      }

      const activeDirection = state.queuedDirection ?? state.direction;
      if (direction === activeDirection || isOppositeDirection(activeDirection, direction)) {
        return {};
      }

      return {
        queuedDirection: direction,
      };
    });
  },
  setSelectedSpeedMs: (selectedSpeedMs) => {
    writeStorage(STORAGE_KEYS.selectedSpeedMs, String(selectedSpeedMs));
    set((state) => ({
      selectedSpeedMs,
      speedMs: getSpeedMs(selectedSpeedMs, getLevel(state.score)),
    }));
  },
  toggleSound: () => {
    const next = !get().soundEnabled;
    writeStorage(STORAGE_KEYS.soundEnabled, String(next));
    set({ soundEnabled: next });
  },
  tick: () => {
    const state = get();
    if (state.status !== "running") {
      return;
    }

    const next = advanceGame({
      snake: state.snake,
      food: state.food,
      direction: state.direction,
      queuedDirection: state.queuedDirection,
      score: state.score,
      selectedSpeedMs: state.selectedSpeedMs,
    });

    if (next.crashed) {
      const highScore = Math.max(state.highScore, state.score);
      const leaderboard =
        state.score > 0
          ? appendLeaderboardEntry(
              state.leaderboard,
              createLeaderboardEntry(state.score, state.level, state.snake.length),
            )
          : state.leaderboard;

      writeStorage(STORAGE_KEYS.highScore, String(highScore));
      writeStorage(STORAGE_KEYS.leaderboard, JSON.stringify(leaderboard));
      set({
        status: "gameover",
        queuedDirection: null,
        highScore,
        leaderboard,
        ...pushEvent(state.eventVersion, "crash"),
      });
      return;
    }

    const highScore = Math.max(state.highScore, next.score);
    if (highScore !== state.highScore) {
      writeStorage(STORAGE_KEYS.highScore, String(highScore));
    }

    set({
      snake: next.snake,
      food: next.food,
      direction: next.direction,
      queuedDirection: next.queuedDirection,
      score: next.score,
      level: next.level,
      speedMs: next.speedMs,
      highScore,
      ...(next.ateFood ? pushEvent(state.eventVersion, "eat") : {}),
    });
  },
}));
