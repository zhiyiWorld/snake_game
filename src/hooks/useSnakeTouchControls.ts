import { useRef, type TouchEvent } from "react";

import { useSnakeStore } from "@/store/useSnakeStore";
import type { Direction } from "@/utils/snake";

const SWIPE_THRESHOLD = 24;

interface TouchPoint {
  x: number;
  y: number;
}

function getSwipeDirection(start: TouchPoint, end: TouchPoint): Direction | null {
  const deltaX = end.x - start.x;
  const deltaY = end.y - start.y;

  if (Math.abs(deltaX) < SWIPE_THRESHOLD && Math.abs(deltaY) < SWIPE_THRESHOLD) {
    return null;
  }

  if (Math.abs(deltaX) > Math.abs(deltaY)) {
    return deltaX > 0 ? "right" : "left";
  }

  return deltaY > 0 ? "down" : "up";
}

export function useSnakeTouchControls() {
  const touchStartRef = useRef<TouchPoint | null>(null);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.changedTouches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleTouchMove = (event: TouchEvent<HTMLElement>) => {
    event.preventDefault();
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];

    if (!start || !touch) {
      return;
    }

    const direction = getSwipeDirection(start, {
      x: touch.clientX,
      y: touch.clientY,
    });

    touchStartRef.current = null;

    if (!direction) {
      return;
    }

    const { setDirection, startGame, status } = useSnakeStore.getState();
    if (status === "idle" || status === "gameover") {
      startGame();
    }
    setDirection(direction);
  };

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
  };
}
