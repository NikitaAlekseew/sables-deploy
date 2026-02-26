export interface ChatMessage {
  id: string;
  userId: number;
  username: string;
  text: string;
  timestamp: string;
}

export interface ChatState {
  messages: ChatMessage[];
  onlineUsers: string[];
  isConnected: boolean;
}
