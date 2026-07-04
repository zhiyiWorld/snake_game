import { useEffect, useRef } from "react";

import { CANVAS_SIZE, CELL_SIZE, type GameStatus, type Point } from "@/utils/snake";

interface SnakeCanvasProps {
  snake: Point[];
  food: Point;
  score: number;
  status: GameStatus;
}

export function SnakeCanvas({ snake, food, score, status }: SnakeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    context.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    const gradient = context.createLinearGradient(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    gradient.addColorStop(0, "#081126");
    gradient.addColorStop(1, "#02040d");
    context.fillStyle = gradient;
    context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    for (let index = 0; index <= CANVAS_SIZE / CELL_SIZE; index += 1) {
      const offset = index * CELL_SIZE;
      context.strokeStyle = "rgba(120, 220, 255, 0.08)";
      context.beginPath();
      context.moveTo(offset, 0);
      context.lineTo(offset, CANVAS_SIZE);
      context.stroke();
      context.beginPath();
      context.moveTo(0, offset);
      context.lineTo(CANVAS_SIZE, offset);
      context.stroke();
    }

    context.fillStyle = "rgba(255,255,255,0.03)";
    context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    snake
      .slice()
      .reverse()
      .forEach((segment, reverseIndex) => {
        const isHead = reverseIndex === snake.length - 1;
        const x = segment.x * CELL_SIZE + 3;
        const y = segment.y * CELL_SIZE + 3;
        const width = CELL_SIZE - 6;
        const radius = isHead ? 10 : 8;

        context.shadowBlur = isHead ? 24 : 18;
        context.shadowColor = isHead ? "#67ff83" : "#00e6ff";
        context.fillStyle = isHead ? "#67ff83" : `rgba(0, 230, 255, ${0.42 + reverseIndex * 0.06})`;
        context.beginPath();
        context.roundRect(x, y, width, width, radius);
        context.fill();
      });

    const pulse = 0.75 + (score % 4) * 0.08;
    context.shadowBlur = 28;
    context.shadowColor = "#ff48b0";
    context.fillStyle = "#ff48b0";
    context.beginPath();
    context.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE * 0.24 * pulse,
      0,
      Math.PI * 2,
    );
    context.fill();

    context.shadowBlur = 0;
    if (status === "paused") {
      context.fillStyle = "rgba(8, 12, 22, 0.36)";
      context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    }
  }, [food, score, snake, status]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      className="aspect-square w-full rounded-[28px] border border-cyan-300/20 bg-[#040816] shadow-[0_0_80px_rgba(0,194,255,0.14)]"
      aria-label="贪吃蛇游戏棋盘"
    />
  );
}
