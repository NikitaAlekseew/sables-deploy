const jwt = require('jsonwebtoken');
const ChatService = require('../services/chat.service');

function chatHandler(io) {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const { user } = jwt.verify(token, process.env.SEKRET_ACCESS);
      socket.user = user;
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', async (socket) => {
    const { user } = socket;
    console.log(`Socket connected: ${socket.id} (user: ${user.login})`);

    ChatService.addUser(socket.id, user.login);

    try {
      const history = await ChatService.getHistory();
      socket.emit('chat:history', history);
    } catch (e) {
      console.error('Error loading chat history:', e);
    }

    socket.broadcast.emit('chat:user-joined', {
      username: user.login,
      onlineUsers: ChatService.getOnlineUsers(),
    });

    socket.emit('chat:online-users', ChatService.getOnlineUsers());

    socket.on('chat:message', async ({ text }) => {
      try {
        const message = await ChatService.addMessage({
          userId: user.id,
          username: user.login,
          text,
        });
        io.emit('chat:message', message);
      } catch (e) {
        console.error('Error saving message:', e);
      }
    });

    socket.on('disconnect', () => {
      ChatService.removeUser(socket.id);

      io.emit('chat:user-left', {
        username: user.login,
        onlineUsers: ChatService.getOnlineUsers(),
      });

      console.log(`Socket disconnected: ${socket.id}`);
    });
  });
}

module.exports = chatHandler;
