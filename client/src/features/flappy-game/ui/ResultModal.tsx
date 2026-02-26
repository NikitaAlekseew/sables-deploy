import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  CircularProgress,
} from '@mui/material';
import type { GameStatus } from '../model/types';

interface ResultModalProps {
  open: boolean;
  playerName: string;
  score: number;
  gameStatus: GameStatus;
  isLoading: boolean;
  error: string | null;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export function ResultModal({
  open,
  playerName,
  score,
  gameStatus,
  isLoading,
  error,
  onPlayAgain,
  onGoHome,
}: ResultModalProps) {
  const isWin = gameStatus === 'won';

  return (
    <Dialog open={open} disableEscapeKeyDown maxWidth="xs" fullWidth>
      <DialogTitle
        sx={{
          textAlign: 'center',
          fontWeight: 'bold',
          color: isWin ? 'success.main' : 'error.main',
        }}
      >
        {isWin ? 'Победа!' : 'Игра окончена'}
      </DialogTitle>
      <DialogContent sx={{ textAlign: 'center' }}>
        {isWin ? (
          <Typography variant="h6">
            Поздравляем, {playerName}! Вы набрали {score} очков!
          </Typography>
        ) : (
          <Typography variant="h6">
            Игра окончена, {playerName}. Ваш счёт: {score}
          </Typography>
        )}

        {isLoading && (
          <CircularProgress size={24} sx={{ mt: 2 }} />
        )}

        {error && (
          <Typography color="error" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', gap: 2, pb: 2 }}>
        <Button
          variant="contained"
          onClick={onPlayAgain}
          disabled={isLoading}
        >
          Играть снова
        </Button>
        <Button
          variant="outlined"
          onClick={onGoHome}
          disabled={isLoading}
        >
          На главную
        </Button>
      </DialogActions>
    </Dialog>
  );
}
