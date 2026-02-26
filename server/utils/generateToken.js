const jwt = require('jsonwebtoken')
const tokenConfig = require('../config/token.config')

function generateToken(payload){
    // jwt.sign(payload, 'secret', {expiresIn: 1000})
    return {
        accessToken: jwt.sign(payload, process.env.SEKRET_ACCESS, tokenConfig.accessToken ),
        refreshToken: jwt.sign(payload, process.env.SEKRET_REFRESH, tokenConfig.refreshToken )
    }
}

module.exports = generateToken