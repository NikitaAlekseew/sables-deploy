const jwt = require('jsonwebtoken')

const verifyAccessToken = (req, res, next) => {

    try {
        
        const token = req.headers.authorization.split(' ')[1]

        const { user } = jwt.verify(token, process.env.SEKRET_ACCESS)

        res.locals.user = user

        next()

    } catch (error) {
        console.log('Не валидный access')
        res.status(403).json({message: 'Не валидный access'})
    }

}

module.exports = verifyAccessToken