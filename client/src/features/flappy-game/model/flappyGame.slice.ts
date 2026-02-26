import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { saveGameResult } from '../api/flappyGameApi';
import type { FlappyGameState, GameResult, GameStatus } from './types';

const initialState: FlappyGameState = {
  playerName: '',
  score: 0,
  gameStatus: 'idle',
  isLoading: false,
  error: null,
};

export const saveGameResultThunk = createAsyncThunk(
  'flappyGame/saveResult',
  async (
    { playerName, score, result }: { playerName: string; score: number; result: GameResult },
    { rejectWithValue }
  ) => {
    try {
      const data = await saveGameResult({ playerName, score, result });
      return data;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Ошибка сохранения результата';
      return rejectWithValue(message);
    }
  }
);

const flappyGameSlice = createSlice({
  name: 'flappyGame',
  initialState,
  reducers: {
    setPlayerName(state, action: PayloadAction<string>) {
      state.playerName = action.payload;
    },
    setScore(state, action: PayloadAction<number>) {
      state.score = action.payload;
    },
    setGameStatus(state, action: PayloadAction<GameStatus>) {
      state.gameStatus = action.payload;
    },
    resetGame(state) {
      state.score = 0;
      state.gameStatus = 'idle';
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(saveGameResultThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveGameResultThunk.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(saveGameResultThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setPlayerName, setScore, setGameStatus, resetGame } = flappyGameSlice.actions;
export const flappyGameReducer = flappyGameSlice.reducer;
