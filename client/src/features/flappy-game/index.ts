export {
  flappyGameReducer,
  setPlayerName,
  setScore,
  setGameStatus,
  resetGame,
  saveGameResultThunk,
} from './model/flappyGame.slice';

export type {
  GameStatus,
  GameResult,
  SaveGameResultPayload,
  FlappyGameState,
} from './model/types';
