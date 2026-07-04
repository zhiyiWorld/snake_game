import { useEffect } from "react";

import { useSnakeStore } from "@/store/useSnakeStore";
import type { Direction } from "@/utils/snake";

const KEY_TO_DIRECTION: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};

export function useSnakeControls() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { status, restartGame, setDirection, startGame, togglePause } = useSnakeStore.getState();
      const direction = KEY_TO_DIRECTION[event.key];

      if (direction) {
        event.preventDefault();
        if (status === "idle" || status === "gameover") {
          startGame();
        }
        setDirection(direction);
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();
        togglePause();
        return;
      }

      if (event.key === "Enter") {
        event.preventDefault();
        restartGame();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
}
