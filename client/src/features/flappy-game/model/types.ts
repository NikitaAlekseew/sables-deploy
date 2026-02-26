export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export type GameResult = 'win' | 'lose';

export interface SaveGameResultPayload {
  playerName: string;
  score: number;
  result: GameResult;
}

export interface SaveGameResultResponse {
  message: string;
  data: {
    id: number;
    playerName: string;
    score: number;
    result: GameResult;
    createdAt: string;
  };
}

export interface FlappyGameState {
  playerName: string;
  score: number;
  gameStatus: GameStatus;
  isLoading: boolean;
  error: string | null;
}
