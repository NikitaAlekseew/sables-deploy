const router = require('express').Router();
const GameController = require('../../controllers/game.controller');

router.post('/score', GameController.saveScore);

module.exports = router;
