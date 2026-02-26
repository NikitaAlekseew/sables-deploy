import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Chip,
  Divider,
  CircularProgress,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import PeopleIcon from '@mui/icons-material/People';
import { useAppDispatch, useAppSelector } from '@/app/store';
import { socket, connectSocket, disconnectSocket } from '@/shared/api/socket';
import {
  ChatMessageList,
  ChatInput,
  setConnected,
  addMessage,
  setHistory,
  setOnlineUsers,
  resetChat,
} from '@/features/chat';
import type { ChatMessage } from '@/features/chat';

export function ChatPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const authStatus = useAppSelector((state) => state.auth.status);
  const { messages, onlineUsers, isConnected } = useAppSelector(
    (state) => state.chat,
  );

  useEffect(() => {
    if (authStatus === 'loading') return;
    if (!user) {
      navigate('/auth', { replace: true });
    }
  }, [user, authStatus, navigate]);

  useEffect(() => {
    if (!user) return;

    connectSocket();
    dispatch(setConnected(true));

    return () => {
      disconnectSocket();
      dispatch(resetChat());
    };
  }, [user, dispatch]);

  useEffect(() => {
    if (!isConnected) return;

    const onMessage = (msg: ChatMessage) => {
      dispatch(addMessage(msg));
    };

    const onHistory = (history: ChatMessage[]) => {
      dispatch(setHistory(history));
    };

    const onOnlineUsers = (users: string[]) => {
      dispatch(setOnlineUsers(users));
    };

    const onUserJoined = ({ onlineUsers: users }: { username: string; onlineUsers: string[] }) => {
      dispatch(setOnlineUsers(users));
    };

    const onUserLeft = ({ onlineUsers: users }: { username: string; onlineUsers: string[] }) => {
      dispatch(setOnlineUsers(users));
    };

    socket.on('chat:message', onMessage);
    socket.on('chat:history', onHistory);
    socket.on('chat:online-users', onOnlineUsers);
    socket.on('chat:user-joined', onUserJoined);
    socket.on('chat:user-left', onUserLeft);

    return () => {
      socket.off('chat:message', onMessage);
      socket.off('chat:history', onHistory);
      socket.off('chat:online-users', onOnlineUsers);
      socket.off('chat:user-joined', onUserJoined);
      socket.off('chat:user-left', onUserLeft);
    };
  }, [isConnected, dispatch]);

  const handleSend = useCallback(
    (text: string) => {
      socket.emit('chat:message', { text });
    },
    [],
  );

  if (authStatus === 'loading' || !user) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', gap: 2, height: 'calc(100vh - 80px)', p: 2 }}>
      <Paper
        elevation={2}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6">
            <ChatIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
            Чат
          </Typography>
        </Box>

        <ChatMessageList messages={messages} currentUser={user.login} />
        <ChatInput onSend={handleSend} />
      </Paper>

      <Paper elevation={2} sx={{ width: 220, p: 2, overflow: 'auto' }}>
        <Typography variant="subtitle2" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <PeopleIcon fontSize="small" />
          Онлайн ({onlineUsers.length})
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {onlineUsers.map((name) => (
            <Chip
              key={name}
              label={name}
              size="small"
              color={name === user.login ? 'primary' : 'default'}
              variant={name === user.login ? 'filled' : 'outlined'}
            />
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default ChatPage;
