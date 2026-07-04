import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import Home from "@/pages/Home";
import { useSnakeStore } from "@/store/useSnakeStore";

describe("Home", () => {
  beforeEach(() => {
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
  });

  it("renders the hero area and primary controls", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { name: "霓虹贪吃蛇" })).toBeInTheDocument();
    expect(screen.getByText("当前状态：待机")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /开始游戏|开始/ })).not.toHaveLength(0);
    expect(screen.getByLabelText("贪吃蛇游戏棋盘")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "排行榜" })).toBeInTheDocument();
    expect(screen.getByText("移动端可直接在棋盘上滑动切换方向，保留按钮操作作为辅助。")).toBeInTheDocument();
  });
});
