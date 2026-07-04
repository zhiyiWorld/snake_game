import { useEffect, useRef } from "react";

import { CANVAS_SIZE, CELL_SIZE, type Direction, type GameStatus, type Point } from "@/utils/snake";

interface SnakeCanvasProps {
  snake: Point[];
  food: Point;
  score: number;
  status: GameStatus;
  direction: Direction;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function getFacingVector(direction: Direction) {
  if (direction === "up") return { x: 0, y: -1 };
  if (direction === "down") return { x: 0, y: 1 };
  if (direction === "left") return { x: -1, y: 0 };
  return { x: 1, y: 0 };
}

export function SnakeCanvas({ snake, food, score, status, direction }: SnakeCanvasProps) {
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

    const head = snake[0];
    const neck = snake[1];
    const resolvedDirection =
      neck && head
        ? head.x > neck.x
          ? "right"
          : head.x < neck.x
            ? "left"
            : head.y > neck.y
              ? "down"
              : "up"
        : direction;
    const facing = getFacingVector(resolvedDirection);
    const side = { x: -facing.y, y: facing.x };

    snake
      .slice()
      .reverse()
      .forEach((segment, reverseIndex) => {
        const isHead = reverseIndex === snake.length - 1;
        const centerX = segment.x * CELL_SIZE + CELL_SIZE / 2;
        const centerY = segment.y * CELL_SIZE + CELL_SIZE / 2;

        if (isHead) {
          const bodyGlow = context.createRadialGradient(centerX - 3, centerY - 4, 4, centerX, centerY, 22);
          bodyGlow.addColorStop(0, "#d5ff89");
          bodyGlow.addColorStop(0.6, "#72ff62");
          bodyGlow.addColorStop(1, "#35a937");

          context.shadowBlur = 26;
          context.shadowColor = "#78ff75";
          context.fillStyle = bodyGlow;
          context.beginPath();
          context.ellipse(centerX, centerY, 12, 11, 0, 0, Math.PI * 2);
          context.fill();

          context.shadowBlur = 0;
          context.fillStyle = "rgba(255,255,255,0.35)";
          context.beginPath();
          context.ellipse(centerX - 3, centerY - 4, 4.5, 2.8, -0.3, 0, Math.PI * 2);
          context.fill();

          const snoutX = centerX + facing.x * 9;
          const snoutY = centerY + facing.y * 9;
          context.fillStyle = "#c7ff8e";
          context.beginPath();
          context.ellipse(snoutX, snoutY, 4.5, 3.4, 0, 0, Math.PI * 2);
          context.fill();

          const eyeBaseX = centerX + facing.x * 2;
          const eyeBaseY = centerY + facing.y * 2;
          const eyeOffset = 4.5;
          const eyes = [
            {
              x: eyeBaseX + side.x * eyeOffset - facing.x * 1.5,
              y: eyeBaseY + side.y * eyeOffset - facing.y * 1.5,
            },
            {
              x: eyeBaseX - side.x * eyeOffset - facing.x * 1.5,
              y: eyeBaseY - side.y * eyeOffset - facing.y * 1.5,
            },
          ];

          for (const eye of eyes) {
            context.fillStyle = "#f4fff7";
            context.beginPath();
            context.arc(eye.x, eye.y, 2.6, 0, Math.PI * 2);
            context.fill();

            context.fillStyle = "#0b1020";
            context.beginPath();
            context.arc(eye.x + facing.x * 0.8, eye.y + facing.y * 0.8, 1.2, 0, Math.PI * 2);
            context.fill();
          }

          context.strokeStyle = "#ff7ea8";
          context.lineWidth = 1.7;
          context.lineCap = "round";
          context.beginPath();
          context.moveTo(snoutX + facing.x * 1.5, snoutY + facing.y * 1.5);
          context.lineTo(snoutX + facing.x * 7 + side.x * 1.6, snoutY + facing.y * 7 + side.y * 1.6);
          context.moveTo(snoutX + facing.x * 1.5, snoutY + facing.y * 1.5);
          context.lineTo(snoutX + facing.x * 7 - side.x * 1.6, snoutY + facing.y * 7 - side.y * 1.6);
          context.stroke();

          return;
        }

        const alpha = clamp(0.36 + reverseIndex * 0.09, 0.36, 0.82);
        const segmentGradient = context.createLinearGradient(
          centerX - 12,
          centerY - 12,
          centerX + 12,
          centerY + 12,
        );
        segmentGradient.addColorStop(0, `rgba(43, 241, 255, ${alpha})`);
        segmentGradient.addColorStop(0.55, `rgba(31, 214, 168, ${clamp(alpha + 0.08, 0.3, 0.92)})`);
        segmentGradient.addColorStop(1, `rgba(12, 132, 111, ${alpha})`);

        context.shadowBlur = 18;
        context.shadowColor = "rgba(0, 230, 255, 0.45)";
        context.fillStyle = segmentGradient;
        context.beginPath();
        context.roundRect(centerX - 10.5, centerY - 9.5, 21, 19, 9);
        context.fill();

        context.shadowBlur = 0;
        context.fillStyle = `rgba(212, 255, 164, ${clamp(alpha - 0.08, 0.18, 0.68)})`;
        context.beginPath();
        context.roundRect(centerX - 8, centerY - 4.5, 16, 9, 4.5);
        context.fill();

        context.strokeStyle = `rgba(6, 46, 44, ${clamp(alpha + 0.08, 0.32, 0.92)})`;
        context.lineWidth = 1.2;
        for (let stripe = -1; stripe <= 1; stripe += 1) {
          context.beginPath();
          context.moveTo(centerX - 7.5, centerY + stripe * 4);
          context.lineTo(centerX + 7.5, centerY + stripe * 4);
          context.stroke();
        }
      });

    const pulse = 0.96 + (score % 4) * 0.05;
    const eggCenterX = food.x * CELL_SIZE + CELL_SIZE / 2;
    const eggCenterY = food.y * CELL_SIZE + CELL_SIZE / 2;

    context.shadowBlur = 24;
    context.shadowColor = "rgba(255, 223, 131, 0.7)";
    context.fillStyle = "rgba(255, 214, 105, 0.2)";
    context.beginPath();
    context.ellipse(eggCenterX, eggCenterY + 1, 12 * pulse, 14 * pulse, 0, 0, Math.PI * 2);
    context.fill();

    context.shadowBlur = 0;
    context.fillStyle = "#fff8eb";
    context.beginPath();
    context.ellipse(eggCenterX, eggCenterY + 1, 8.6 * pulse, 10.8 * pulse, 0, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "#d9cbb4";
    context.lineWidth = 1;
    context.beginPath();
    context.ellipse(eggCenterX, eggCenterY + 1, 8.6 * pulse, 10.8 * pulse, 0, 0, Math.PI * 2);
    context.stroke();

    context.fillStyle = "rgba(255,255,255,0.75)";
    context.beginPath();
    context.ellipse(eggCenterX - 2.6, eggCenterY - 4.4, 2.8, 4, -0.25, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#ffbe3d";
    context.beginPath();
    context.arc(eggCenterX, eggCenterY + 1.6, 2.5 * pulse, 0, Math.PI * 2);
    context.fill();

    context.shadowBlur = 0;
    if (status === "paused") {
      context.fillStyle = "rgba(8, 12, 22, 0.36)";
      context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    }
  }, [direction, food, score, snake, status]);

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
