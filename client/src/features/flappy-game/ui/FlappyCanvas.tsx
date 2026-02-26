import { useRef, useEffect, useCallback } from 'react';
import { Box } from '@mui/material';
import {
  GAME_CONFIG,
  createInitialGameState,
  updateGameState,
  jumpBird,
  renderGame,
  type GameState,
} from '../lib/gameEngine';

interface FlappyCanvasProps {
  isPlaying: boolean;
  onScoreChange: (score: number) => void;
  onGameEnd: (score: number, isWin: boolean) => void;
}

export function FlappyCanvas({ isPlaying, onScoreChange, onGameEnd }: FlappyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameStateRef = useRef<GameState>(createInitialGameState());
  const animationIdRef = useRef<number>(0);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    gameStateRef.current = updateGameState(gameStateRef.current);
    const state = gameStateRef.current;

    renderGame(ctx, state);

    if (state.isGameOver) {
      onGameEnd(state.score, false);
      return;
    }

    if (state.isWin) {
      onGameEnd(state.score, true);
      return;
    }

    onScoreChange(state.score);
    animationIdRef.current = requestAnimationFrame(gameLoop);
  }, [onScoreChange, onGameEnd]);

  useEffect(() => {
    if (isPlaying) {
      gameStateRef.current = createInitialGameState();
      animationIdRef.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [isPlaying, gameLoop]);

  const handleJump = useCallback(() => {
    if (!isPlaying) return;
    gameStateRef.current = {
      ...gameStateRef.current,
      bird: jumpBird(gameStateRef.current.bird),
    };
  }, [isPlaying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleJump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleJump]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!isPlaying) {
      ctx.fillStyle = GAME_CONFIG.COLORS.BACKGROUND;
      ctx.fillRect(0, 0, GAME_CONFIG.CANVAS_WIDTH, GAME_CONFIG.CANVAS_HEIGHT);

      ctx.fillStyle = GAME_CONFIG.COLORS.GROUND;
      ctx.fillRect(
        0,
        GAME_CONFIG.CANVAS_HEIGHT - GAME_CONFIG.GROUND_HEIGHT,
        GAME_CONFIG.CANVAS_WIDTH,
        GAME_CONFIG.GROUND_HEIGHT
      );

      ctx.fillStyle = GAME_CONFIG.COLORS.TEXT;
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.strokeStyle = GAME_CONFIG.COLORS.TEXT_SHADOW;
      ctx.lineWidth = 3;
      const text = 'Flappy Bird';
      ctx.strokeText(text, GAME_CONFIG.CANVAS_WIDTH / 2, GAME_CONFIG.CANVAS_HEIGHT / 2);
      ctx.fillText(text, GAME_CONFIG.CANVAS_WIDTH / 2, GAME_CONFIG.CANVAS_HEIGHT / 2);
    }
  }, [isPlaying]);

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <canvas
        ref={canvasRef}
        width={GAME_CONFIG.CANVAS_WIDTH}
        height={GAME_CONFIG.CANVAS_HEIGHT}
        onClick={handleJump}
        style={{
          border: '3px solid #2c3e50',
          borderRadius: 8,
          cursor: isPlaying ? 'pointer' : 'default',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
      />
    </Box>
  );
}
