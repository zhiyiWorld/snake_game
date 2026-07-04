import { useEffect } from "react";

import { useSnakeStore } from "@/store/useSnakeStore";

export function useSnakeLoop() {
  const status = useSnakeStore((state) => state.status);
  const speedMs = useSnakeStore((state) => state.speedMs);
  const tick = useSnakeStore((state) => state.tick);

  useEffect(() => {
    if (status !== "running") {
      return undefined;
    }

    let frameId = 0;
    let lastTime = performance.now();
    let accumulated = 0;

    const loop = (now: number) => {
      accumulated += now - lastTime;
      lastTime = now;

      while (accumulated >= speedMs) {
        tick();
        accumulated -= speedMs;
      }

      frameId = window.requestAnimationFrame(loop);
    };

    frameId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frameId);
  }, [speedMs, status, tick]);
}
