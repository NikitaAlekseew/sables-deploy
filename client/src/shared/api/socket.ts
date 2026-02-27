import { io, type Socket } from 'socket.io-client';
import { getAccessToken } from './axiosInstance';

export const socket: Socket = io(import.meta.env.VITE_API_URL, {
  autoConnect: false,
});

export function connectSocket() {
  socket.auth = { token: getAccessToken() };
  socket.connect();
}

export function disconnectSocket() {
  socket.disconnect();
}
