'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GameScores extends Model {
    static associate(models) {
      // define association here
    }
  }
  GameScores.init(
    {
      playerName: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
          len: [2, 20],
          notEmpty: true,
        },
      },
      score: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 0,
          max: 20,
        },
      },
      result: {
        type: DataTypes.ENUM('win', 'lose'),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'GameScores',
    }
  );
  return GameScores;
};
