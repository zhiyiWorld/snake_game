export const BOARD_SIZE = 18;
export const CELL_SIZE = 28;
export const CANVAS_SIZE = BOARD_SIZE * CELL_SIZE;
export const MIN_SPEED_MS = 72;

export const SPEED_PRESETS = [
  { label: "巡航", value: 180 },
  { label: "标准", value: 145 },
  { label: "暴走", value: 110 },
] as const;

export type Direction = "up" | "down" | "left" | "right";
export type GameStatus = "idle" | "running" | "paused" | "gameover";
export type GameEvent = "start" | "eat" | "pause" | "resume" | "crash" | "reset";

export interface Point {
  x: number;
  y: number;
}

export interface SnakeSnapshot {
  snake: Point[];
  food: Point;
  direction: Direction;
  queuedDirection: Direction | null;
  score: number;
  selectedSpeedMs: number;
}

export interface TickResult {
  snake: Point[];
  food: Point;
  direction: Direction;
  queuedDirection: null;
  score: number;
  level: number;
  speedMs: number;
  ateFood: boolean;
  crashed: boolean;
}

const VECTORS: Record<Direction, Point> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function getInitialSnake(): Point[] {
  return [
    { x: 4, y: 9 },
    { x: 3, y: 9 },
    { x: 2, y: 9 },
  ];
}

export function getInitialFood(): Point {
  return { x: 12, y: 9 };
}

export function isSamePoint(a: Point, b: Point): boolean {
  return a.x === b.x && a.y === b.y;
}

export function isOppositeDirection(current: Direction, next: Direction): boolean {
  return (
    (current === "up" && next === "down") ||
    (current === "down" && next === "up") ||
    (current === "left" && next === "right") ||
    (current === "right" && next === "left")
  );
}

export function resolveDirection(current: Direction, queuedDirection: Direction | null): Direction {
  if (!queuedDirection || isOppositeDirection(current, queuedDirection)) {
    return current;
  }

  return queuedDirection;
}

export function createFood(
  snake: Point[],
  boardSize = BOARD_SIZE,
  random = Math.random,
): Point {
  const available: Point[] = [];

  for (let y = 0; y < boardSize; y += 1) {
    for (let x = 0; x < boardSize; x += 1) {
      const cell = { x, y };
      if (!snake.some((segment) => isSamePoint(segment, cell))) {
        available.push(cell);
      }
    }
  }

  if (available.length === 0) {
    return getInitialFood();
  }

  const index = Math.min(available.length - 1, Math.floor(random() * available.length));
  return available[index];
}

export function getLevel(score: number): number {
  return Math.floor(score / 5) + 1;
}

export function getSpeedMs(selectedSpeedMs: number, level: number): number {
  return Math.max(MIN_SPEED_MS, selectedSpeedMs - (level - 1) * 9);
}

export function createGameSnapshot(selectedSpeedMs: number): TickResult {
  return {
    snake: getInitialSnake(),
    food: getInitialFood(),
    direction: "right",
    queuedDirection: null,
    score: 0,
    level: 1,
    speedMs: selectedSpeedMs,
    ateFood: false,
    crashed: false,
  };
}

export function getStatusLabel(status: GameStatus): string {
  if (status === "running") return "运行中";
  if (status === "paused") return "已暂停";
  if (status === "gameover") return "已结束";
  return "待机";
}

export function getStatusMessage(status: GameStatus, score: number, level: number): string {
  if (status === "idle") return "按开始键或空格键，进入霓虹赛道。";
  if (status === "paused") return "节奏已冻结，继续即可回到赛道。";
  if (status === "gameover") return `本局得分 ${score}，到达 ${level} 级。立即重开再冲一局。`;
  if (score === 0) return "保持节奏，先拿下第一颗能量果实。";
  return `你正在第 ${level} 级，蛇身已经开始提速。`;
}

export function advanceGame(
  snapshot: SnakeSnapshot,
  boardSize = BOARD_SIZE,
  random = Math.random,
): TickResult {
  const direction = resolveDirection(snapshot.direction, snapshot.queuedDirection);
  const head = snapshot.snake[0];
  const vector = VECTORS[direction];
  const nextHead = {
    x: head.x + vector.x,
    y: head.y + vector.y,
  };
  const willEat = isSamePoint(nextHead, snapshot.food);
  const bodyToCheck = willEat ? snapshot.snake : snapshot.snake.slice(0, -1);

  const crashed =
    nextHead.x < 0 ||
    nextHead.y < 0 ||
    nextHead.x >= boardSize ||
    nextHead.y >= boardSize ||
    bodyToCheck.some((segment) => isSamePoint(segment, nextHead));

  if (crashed) {
    return {
      snake: snapshot.snake,
      food: snapshot.food,
      direction,
      queuedDirection: null,
      score: snapshot.score,
      level: getLevel(snapshot.score),
      speedMs: getSpeedMs(snapshot.selectedSpeedMs, getLevel(snapshot.score)),
      ateFood: false,
      crashed: true,
    };
  }

  const nextSnake = [nextHead, ...snapshot.snake];
  if (!willEat) {
    nextSnake.pop();
  }

  const nextScore = snapshot.score + (willEat ? 1 : 0);
  const nextLevel = getLevel(nextScore);

  return {
    snake: nextSnake,
    food: willEat ? createFood(nextSnake, boardSize, random) : snapshot.food,
    direction,
    queuedDirection: null,
    score: nextScore,
    level: nextLevel,
    speedMs: getSpeedMs(snapshot.selectedSpeedMs, nextLevel),
    ateFood: willEat,
    crashed: false,
  };
}
