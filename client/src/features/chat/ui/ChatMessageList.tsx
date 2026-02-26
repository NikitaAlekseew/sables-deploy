import { useEffect, useRef } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import type { ChatMessage } from '../model/types';

interface ChatMessageListProps {
  messages: ChatMessage[];
  currentUser: string;
}

export function ChatMessageList({ messages, currentUser }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <Box
      sx={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        p: 2,
      }}
    >
      {messages.length === 0 && (
        <Typography color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
          Сообщений пока нет. Напишите первое!
        </Typography>
      )}

      {messages.map((msg) => {
        const isOwn = msg.username === currentUser;

        return (
          <Box
            key={msg.id}
            sx={{
              display: 'flex',
              justifyContent: isOwn ? 'flex-end' : 'flex-start',
            }}
          >
            <Paper
              elevation={1}
              sx={{
                p: 1.5,
                maxWidth: '70%',
                bgcolor: isOwn ? 'primary.main' : 'grey.100',
                color: isOwn ? 'primary.contrastText' : 'text.primary',
                borderRadius: 2,
              }}
            >
              {!isOwn && (
                <Typography variant="caption" fontWeight="bold" display="block">
                  {msg.username}
                </Typography>
              )}
              <Typography variant="body2">{msg.text}</Typography>
              <Typography
                variant="caption"
                sx={{
                  opacity: 0.7,
                  display: 'block',
                  textAlign: 'right',
                  mt: 0.5,
                }}
              >
                {new Date(msg.timestamp).toLocaleTimeString('ru-RU', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Typography>
            </Paper>
          </Box>
        );
      })}

      <div ref={bottomRef} />
    </Box>
  );
}
