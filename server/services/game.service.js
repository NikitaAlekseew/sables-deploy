const { GameScores } = require('../db/models');

class GameService {
  static async saveScore({ playerName, score, result }) {
    if (!playerName || typeof score !== 'number' || !result) {
      throw new Error('Некорректные данные: имя, очки и результат обязательны');
    }

    if (playerName.length < 2 || playerName.length > 20) {
      throw new Error('Имя должно быть от 2 до 20 символов');
    }

    if (score < 0 || score > 20) {
      throw new Error('Очки должны быть от 0 до 20');
    }

    if (!['win', 'lose'].includes(result)) {
      throw new Error('Результат должен быть win или lose');
    }

    const record = await GameScores.create({ playerName, score, result });
    return record;
  }

  static async getTopScores(limit = 10) {
    const scores = await GameScores.findAll({
      order: [['score', 'DESC']],
      limit,
    });
    return scores;
  }
}

module.exports = GameService;
