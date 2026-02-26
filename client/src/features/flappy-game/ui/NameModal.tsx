import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material';

interface NameModalProps {
  open: boolean;
  onStart: (name: string) => void;
}

export function NameModal({ open, onStart }: NameModalProps) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const isValid = name.trim().length >= 2 && name.trim().length <= 20;

  const handleChange = (value: string) => {
    setName(value);
    if (value.trim().length < 2) {
      setError('Минимум 2 символа');
    } else if (value.trim().length > 20) {
      setError('Максимум 20 символов');
    } else {
      setError('');
    }
  };

  const handleStart = () => {
    if (!isValid) return;
    onStart(name.trim());
    setName('');
    setError('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && isValid) {
      handleStart();
    }
  };

  return (
    <Dialog open={open} disableEscapeKeyDown maxWidth="xs" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 'bold' }}>
        Flappy Bird
      </DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          fullWidth
          label="Введите ваше имя"
          value={name}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          error={!!error}
          helperText={error || 'От 2 до 20 символов'}
          slotProps={{ htmlInput: { maxLength: 20 } }}
          sx={{ mt: 1 }}
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
        <Button
          variant="contained"
          size="large"
          disabled={!isValid}
          onClick={handleStart}
          sx={{ minWidth: 160 }}
        >
          Начать игру
        </Button>
      </DialogActions>
    </Dialog>
  );
}
