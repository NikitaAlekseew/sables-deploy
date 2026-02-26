import { io, type Socket } from 'socket.io-client';
import { getAccessToken } from './axiosInstance';

const SOCKET_URL = 'http://localhost:3001';

export const socket: Socket = io(SOCKET_URL, {
  autoConnect: false,
});

export function connectSocket() {
  socket.auth = { token: getAccessToken() };
  socket.connect();
}

export function disconnectSocket() {
  socket.disconnect();
}
