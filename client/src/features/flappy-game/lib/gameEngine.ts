export const GAME_CONFIG = {
  CANVAS_WIDTH: 400,
  CANVAS_HEIGHT: 600,
  GRAVITY: 0.5,
  JUMP_FORCE: -8,
  BIRD_SIZE: 30,
  PIPE_WIDTH: 50,
  PIPE_GAP: 150,
  PIPE_SPEED: 3,
  PIPE_INTERVAL: 100,
  WIN_SCORE: 20,
  GROUND_HEIGHT: 50,
  COLORS: {
    BACKGROUND: '#70c5ce',
    BIRD: '#f5c842',
    PIPE: '#2ecc71',
    GROUND: '#ded895',
    TEXT: '#ffffff',
    TEXT_SHADOW: '#000000',
  },
} as const;

export interface Bird {
  x: number;
  y: number;
  velocity: number;
  size: number;
}

export interface Pipe {
  x: number;
  topHeight: number;
  passed: boolean;
}

export interface GameState {
  bird: Bird;
  pipes: Pipe[];
  score: number;
  frameCount: number;
  isGameOver: boolean;
  isWin: boolean;
}

export function createInitialGameState(): GameState {
  return {
    bird: {
      x: 80,
      y: GAME_CONFIG.CANVAS_HEIGHT / 2,
      velocity: 0,
      size: GAME_CONFIG.BIRD_SIZE,
    },
    pipes: [],
    score: 0,
    frameCount: 0,
    isGameOver: false,
    isWin: false,
  };
}

export function generatePipe(): Pipe {
  const minTop = 60;
  const maxTop = GAME_CONFIG.CANVAS_HEIGHT - GAME_CONFIG.PIPE_GAP - GAME_CONFIG.GROUND_HEIGHT - 60;
  const topHeight = Math.floor(Math.random() * (maxTop - minTop)) + minTop;

  return {
    x: GAME_CONFIG.CANVAS_WIDTH,
    topHeight,
    passed: false,
  };
}

export function updateBird(bird: Bird): Bird {
  return {
    ...bird,
    velocity: bird.velocity + GAME_CONFIG.GRAVITY,
    y: bird.y + bird.velocity + GAME_CONFIG.GRAVITY,
  };
}

export function jumpBird(bird: Bird): Bird {
  return {
    ...bird,
    velocity: GAME_CONFIG.JUMP_FORCE,
  };
}

export function updatePipes(pipes: Pipe[]): Pipe[] {
  return pipes
    .map((pipe) => ({ ...pipe, x: pipe.x - GAME_CONFIG.PIPE_SPEED }))
    .filter((pipe) => pipe.x + GAME_CONFIG.PIPE_WIDTH > -10);
}

export function checkCollision(bird: Bird, pipes: Pipe[]): boolean {
  const groundY = GAME_CONFIG.CANVAS_HEIGHT - GAME_CONFIG.GROUND_HEIGHT;

  if (bird.y - bird.size / 2 <= 0 || bird.y + bird.size / 2 >= groundY) {
    return true;
  }

  for (const pipe of pipes) {
    const pipeRight = pipe.x + GAME_CONFIG.PIPE_WIDTH;
    const birdLeft = bird.x - bird.size / 2;
    const birdRight = bird.x + bird.size / 2;
    const birdTop = bird.y - bird.size / 2;
    const birdBottom = bird.y + bird.size / 2;

    if (birdRight > pipe.x && birdLeft < pipeRight) {
      if (birdTop < pipe.topHeight || birdBottom > pipe.topHeight + GAME_CONFIG.PIPE_GAP) {
        return true;
      }
    }
  }

  return false;
}

export function calculateScore(bird: Bird, pipes: Pipe[]): { pipes: Pipe[]; scored: number } {
  let scored = 0;
  const updatedPipes = pipes.map((pipe) => {
    if (!pipe.passed && pipe.x + GAME_CONFIG.PIPE_WIDTH < bird.x) {
      scored += 1;
      return { ...pipe, passed: true };
    }
    return pipe;
  });

  return { pipes: updatedPipes, scored };
}

export function updateGameState(state: GameState): GameState {
  if (state.isGameOver || state.isWin) return state;

  const bird = updateBird(state.bird);
  let pipes = updatePipes(state.pipes);
  const frameCount = state.frameCount + 1;

  if (frameCount % GAME_CONFIG.PIPE_INTERVAL === 0) {
    pipes = [...pipes, generatePipe()];
  }

  if (checkCollision(bird, pipes)) {
    return { ...state, bird, pipes, frameCount, isGameOver: true };
  }

  const { pipes: scoredPipes, scored } = calculateScore(bird, pipes);
  const newScore = state.score + scored;

  if (newScore >= GAME_CONFIG.WIN_SCORE) {
    return {
      ...state,
      bird,
      pipes: scoredPipes,
      score: newScore,
      frameCount,
      isWin: true,
    };
  }

  return {
    ...state,
    bird,
    pipes: scoredPipes,
    score: newScore,
    frameCount,
  };
}

export function renderGame(ctx: CanvasRenderingContext2D, state: GameState): void {
  const { CANVAS_WIDTH, CANVAS_HEIGHT, COLORS, PIPE_WIDTH, PIPE_GAP, GROUND_HEIGHT } =
    GAME_CONFIG;

  ctx.fillStyle = COLORS.BACKGROUND;
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.fillStyle = COLORS.GROUND;
  ctx.fillRect(0, CANVAS_HEIGHT - GROUND_HEIGHT, CANVAS_WIDTH, GROUND_HEIGHT);

  ctx.fillStyle = COLORS.PIPE;
  for (const pipe of state.pipes) {
    ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
    ctx.fillRect(
      pipe.x,
      pipe.topHeight + PIPE_GAP,
      PIPE_WIDTH,
      CANVAS_HEIGHT - pipe.topHeight - PIPE_GAP - GROUND_HEIGHT
    );

    ctx.fillStyle = '#27ae60';
    ctx.fillRect(pipe.x - 3, pipe.topHeight - 20, PIPE_WIDTH + 6, 20);
    ctx.fillRect(pipe.x - 3, pipe.topHeight + PIPE_GAP, PIPE_WIDTH + 6, 20);
    ctx.fillStyle = COLORS.PIPE;
  }

  const { bird } = state;
  ctx.fillStyle = COLORS.BIRD;
  ctx.beginPath();
  ctx.ellipse(bird.x, bird.y, bird.size / 2 + 2, bird.size / 2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e67e22';
  ctx.beginPath();
  ctx.moveTo(bird.x + bird.size / 2, bird.y);
  ctx.lineTo(bird.x + bird.size / 2 + 10, bird.y - 3);
  ctx.lineTo(bird.x + bird.size / 2 + 10, bird.y + 3);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(bird.x + 5, bird.y - 5, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.arc(bird.x + 7, bird.y - 5, 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COLORS.TEXT;
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.strokeStyle = COLORS.TEXT_SHADOW;
  ctx.lineWidth = 3;
  ctx.strokeText(String(state.score), CANVAS_WIDTH / 2, 50);
  ctx.fillText(String(state.score), CANVAS_WIDTH / 2, 50);
}
