import { describe, expect, it } from "vitest";

import { advanceGame, createFood, getSpeedMs, isSamePoint, resolveDirection } from "@/utils/snake";

describe("snake utils", () => {
  it("moves forward without growing when food is elsewhere", () => {
    const result = advanceGame({
      snake: [
        { x: 3, y: 3 },
        { x: 2, y: 3 },
        { x: 1, y: 3 },
      ],
      food: { x: 6, y: 6 },
      direction: "right",
      queuedDirection: null,
      score: 0,
      selectedSpeedMs: 145,
    });

    expect(result.crashed).toBe(false);
    expect(result.score).toBe(0);
    expect(result.snake).toEqual([
      { x: 4, y: 3 },
      { x: 3, y: 3 },
      { x: 2, y: 3 },
    ]);
  });

  it("grows and respawns food after eating", () => {
    const result = advanceGame(
      {
        snake: [
          { x: 3, y: 3 },
          { x: 2, y: 3 },
          { x: 1, y: 3 },
        ],
        food: { x: 4, y: 3 },
        direction: "right",
        queuedDirection: null,
        score: 4,
        selectedSpeedMs: 145,
      },
      18,
      () => 0,
    );

    expect(result.ateFood).toBe(true);
    expect(result.score).toBe(5);
    expect(result.level).toBe(2);
    expect(result.speedMs).toBe(getSpeedMs(145, 2));
    expect(result.snake).toHaveLength(4);
    expect(isSamePoint(result.food, { x: 0, y: 0 })).toBe(true);
  });

  it("detects wall collision", () => {
    const result = advanceGame({
      snake: [
        { x: 17, y: 9 },
        { x: 16, y: 9 },
        { x: 15, y: 9 },
      ],
      food: { x: 1, y: 1 },
      direction: "right",
      queuedDirection: null,
      score: 2,
      selectedSpeedMs: 145,
    });

    expect(result.crashed).toBe(true);
    expect(result.score).toBe(2);
  });

  it("prevents direct reverse direction", () => {
    expect(resolveDirection("right", "left")).toBe("right");
    expect(resolveDirection("up", "right")).toBe("right");
  });

  it("never creates food on the snake body", () => {
    const food = createFood(
      [
        { x: 0, y: 0 },
        { x: 1, y: 0 },
        { x: 2, y: 0 },
      ],
      4,
      () => 0,
    );

    expect(food).toEqual({ x: 3, y: 0 });
  });
});
