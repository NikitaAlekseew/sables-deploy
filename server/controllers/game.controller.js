const GameService = require('../services/game.service');

class GameController {
  static async saveScore(req, res) {
    const { playerName, score, result } = req.body;

    try {
      const data = await GameService.saveScore({ playerName, score, result });
      res.status(201).json({ message: 'Результат сохранён', data });
    } catch (error) {
      console.log('Ошибка сохранения результата:', error.message);
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = GameController;
