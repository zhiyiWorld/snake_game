import { beforeEach, describe, expect, it } from "vitest";

import { useSnakeStore } from "@/store/useSnakeStore";

function resetStore() {
  useSnakeStore.setState({
    status: "idle",
    snake: [
      { x: 4, y: 9 },
      { x: 3, y: 9 },
      { x: 2, y: 9 },
    ],
    food: { x: 12, y: 9 },
    direction: "right",
    queuedDirection: null,
    score: 0,
    highScore: 0,
    level: 1,
    speedMs: 145,
    selectedSpeedMs: 145,
    soundEnabled: true,
    leaderboard: [],
    lastEvent: null,
    eventVersion: 0,
  });
}

describe("useSnakeStore", () => {
  beforeEach(() => {
    resetStore();
  });

  it("starts, pauses and resumes without losing current board state", () => {
    const startState = useSnakeStore.getState();
    startState.startGame();

    const runningState = useSnakeStore.getState();
    const runningHead = runningState.snake[0];
    expect(runningState.status).toBe("running");

    runningState.pauseGame();
    const pausedState = useSnakeStore.getState();
    expect(pausedState.status).toBe("paused");
    expect(pausedState.snake[0]).toEqual(runningHead);

    pausedState.resumeGame();
    const resumedState = useSnakeStore.getState();
    expect(resumedState.status).toBe("running");
    expect(resumedState.snake[0]).toEqual(runningHead);
  });

  it("does not advance while paused", () => {
    const state = useSnakeStore.getState();
    state.startGame();
    state.pauseGame();

    const pausedHead = useSnakeStore.getState().snake[0];
    useSnakeStore.getState().tick();

    expect(useSnakeStore.getState().snake[0]).toEqual(pausedHead);
    expect(useSnakeStore.getState().status).toBe("paused");
  });

  it("writes score into leaderboard on game over", () => {
    useSnakeStore.setState({
      status: "running",
      score: 7,
      level: 2,
      snake: [
        { x: 17, y: 9 },
        { x: 16, y: 9 },
        { x: 15, y: 9 },
        { x: 14, y: 9 },
      ],
      food: { x: 0, y: 0 },
      direction: "right",
      queuedDirection: null,
      leaderboard: [],
    });

    useSnakeStore.getState().tick();

    const state = useSnakeStore.getState();
    expect(state.status).toBe("gameover");
    expect(state.leaderboard).toHaveLength(1);
    expect(state.leaderboard[0].score).toBe(7);
    expect(state.leaderboard[0].level).toBe(2);
    expect(state.leaderboard[0].snakeLength).toBe(4);
  });
});
