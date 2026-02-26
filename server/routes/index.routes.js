const router = require('express').Router()
const userRouter = require('./user/user.routes')
const tokensRouter = require('./tokens/tokens.routes')
const gameRouter = require('./game/game.routes')


router.get('/status', (_, res) => {
    res.json({message: 'Server started'})
})

router.use('/user', userRouter)

router.use('/tokens', tokensRouter)

router.use('/game', gameRouter)

module.exports = router