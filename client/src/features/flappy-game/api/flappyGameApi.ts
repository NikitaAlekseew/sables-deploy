import $api from '@/shared/api/axiosInstance';
import type { SaveGameResultPayload, SaveGameResultResponse } from '../model/types';

export const saveGameResult = async (
  payload: SaveGameResultPayload
): Promise<SaveGameResultResponse> => {
  const { data } = await $api.post<SaveGameResultResponse>('/game/score', payload);
  return data;
};
