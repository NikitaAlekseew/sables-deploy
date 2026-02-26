const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const serverConfig = (app) => {

    app.use(express.json())

    app.use(express.static('public'))

    app.use(express.urlencoded({extended: true}))

    app.use(cors({
        origin: 'http://localhost:5173',
        credentials: true
    }))

    app.use(cookieParser())

}

module.exports = serverConfig