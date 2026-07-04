## 1. 架构设计
```mermaid
flowchart LR
    A["用户界面层"] --> B["游戏逻辑层"]
    B --> C["渲染层"]
    B --> D["状态存储层"]
    D --> E["浏览器本地存储"]
```

本项目采用纯前端架构，不引入后端服务。React 负责界面组织，游戏循环与碰撞检测在前端逻辑层完成，Canvas 负责高频渲染，本地存储用于保存最高分和用户偏好。

## 2. 技术描述
- 前端：React 18 + TypeScript + Vite
- 样式：Tailwind CSS 3 + 自定义 CSS 变量 + 少量关键帧动画
- 渲染：HTML5 Canvas 负责游戏场景绘制
- 状态管理：React Hooks + 局部状态拆分
- 数据存储：localStorage 保存最高分、音效偏好、速度设置
- 初始化工具：Vite

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| / | 贪吃蛇游戏主页，包含游戏画布、控制面板、规则说明和结算层 |

## 4. API 定义
本项目不依赖远程接口，核心数据全部在浏览器本地处理。

```ts
type Direction = "up" | "down" | "left" | "right";

interface Point {
  x: number;
  y: number;
}

interface GameState {
  status: "idle" | "running" | "paused" | "gameover";
  snake: Point[];
  food: Point;
  direction: Direction;
  queuedDirection: Direction | null;
  score: number;
  highScore: number;
  level: number;
  speedMs: number;
  soundEnabled: boolean;
}
```

## 5. 数据模型
### 5.1 数据模型定义
```mermaid
erDiagram
    LOCAL_SETTINGS {
      number high_score
      boolean sound_enabled
      number speed_ms
    }
    GAME_SESSION {
      string status
      number score
      number level
      string direction
    }
    LOCAL_SETTINGS ||--|| GAME_SESSION : "influences"
```

### 5.2 数据定义
```ts
const STORAGE_KEYS = {
  highScore: "snake.highScore",
  soundEnabled: "snake.soundEnabled",
  speedMs: "snake.speedMs",
} as const;
```

## 6. 实现要点
1. 游戏循环使用 `requestAnimationFrame` 配合时间差控制步进，避免单纯 `setInterval` 带来的节奏漂移。
2. 蛇移动、碰撞检测、食物生成和得分结算封装为独立逻辑函数，方便测试和维护。
3. Canvas 仅负责绘制，React 负责外围界面和控制状态，避免频繁重渲染整页。
4. 使用 CSS 变量统一颜色与发光效果，保证视觉风格一致。
5. 最高分和设置在初始化时读取，并在关键操作后同步写入 `localStorage`。
6. 桌面端优先支持键盘操作，同时保留按钮控制，提升可访问性。
