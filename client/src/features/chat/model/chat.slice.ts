import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ChatMessage, ChatState } from './types';

const initialState: ChatState = {
  messages: [],
  onlineUsers: [],
  isConnected: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setConnected(state, action: PayloadAction<boolean>) {
      state.isConnected = action.payload;
    },
    addMessage(state, action: PayloadAction<ChatMessage>) {
      state.messages.push(action.payload);
    },
    setHistory(state, action: PayloadAction<ChatMessage[]>) {
      state.messages = action.payload;
    },
    setOnlineUsers(state, action: PayloadAction<string[]>) {
      state.onlineUsers = action.payload;
    },
    resetChat(state) {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setConnected,
  addMessage,
  setHistory,
  setOnlineUsers,
  resetChat,
} = chatSlice.actions;

export const chatReducer = chatSlice.reducer;
