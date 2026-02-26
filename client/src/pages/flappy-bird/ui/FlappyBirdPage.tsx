import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/app/store';
import {
  setPlayerName,
  setScore,
  setGameStatus,
  resetGame,
  saveGameResultThunk,
} from '@/features/flappy-game';
import { FlappyCanvas } from '@/features/flappy-game/ui/FlappyCanvas';
import { NameModal } from '@/features/flappy-game/ui/NameModal';
import { ResultModal } from '@/features/flappy-game/ui/ResultModal';

export function FlappyBirdPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { playerName, score, gameStatus, isLoading, error } = useAppSelector(
    (state) => state.flappyGame
  );

  const handleStart = useCallback(
    (name: string) => {
      dispatch(setPlayerName(name));
      dispatch(setGameStatus('playing'));
    },
    [dispatch]
  );

  const handleScoreChange = useCallback(
    (newScore: number) => {
      dispatch(setScore(newScore));
    },
    [dispatch]
  );

  const handleGameEnd = useCallback(
    (finalScore: number, isWin: boolean) => {
      const status = isWin ? 'won' : 'lost';
      dispatch(setScore(finalScore));
      dispatch(setGameStatus(status));
      dispatch(
        saveGameResultThunk({
          playerName,
          score: finalScore,
          result: isWin ? 'win' : 'lose',
        })
      );
    },
    [dispatch, playerName]
  );

  const handlePlayAgain = useCallback(() => {
    dispatch(resetGame());
  }, [dispatch]);

  const handleGoHome = useCallback(() => {
    dispatch(resetGame());
    navigate('/');
  }, [dispatch, navigate]);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pt: 3,
        minHeight: '80vh',
      }}
    >
      <FlappyCanvas
        isPlaying={gameStatus === 'playing'}
        onScoreChange={handleScoreChange}
        onGameEnd={handleGameEnd}
      />

      <NameModal open={gameStatus === 'idle'} onStart={handleStart} />

      <ResultModal
        open={gameStatus === 'won' || gameStatus === 'lost'}
        playerName={playerName}
        score={score}
        gameStatus={gameStatus}
        isLoading={isLoading}
        error={error}
        onPlayAgain={handlePlayAgain}
        onGoHome={handleGoHome}
      />
    </Box>
  );
}
