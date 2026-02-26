const { Messages } = require('../db/models');

const onlineUsers = new Map();

class ChatService {
  static async addMessage({ userId, username, text }) {
    const message = await Messages.create({ userId, username, text });
    return {
      id: message.id.toString(),
      userId: message.userId,
      username: message.username,
      text: message.text,
      timestamp: message.createdAt.toISOString(),
    };
  }

  static async getHistory() {
    const messages = await Messages.findAll({
      order: [['createdAt', 'ASC']],
      limit: 100,
    });
    return messages.map((m) => ({
      id: m.id.toString(),
      userId: m.userId,
      username: m.username,
      text: m.text,
      timestamp: m.createdAt.toISOString(),
    }));
  }

  static addUser(socketId, username) {
    onlineUsers.set(socketId, username);
    return username;
  }

  static removeUser(socketId) {
    const username = onlineUsers.get(socketId);
    onlineUsers.delete(socketId);
    return username;
  }

  static getOnlineUsers() {
    return [...onlineUsers.values()];
  }
}

module.exports = ChatService;
