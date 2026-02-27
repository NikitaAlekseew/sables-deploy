const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const serverConfig = (app) => {

    app.use(express.json())

    app.use(express.static('public'))

    app.use(express.urlencoded({extended: true}))

    app.use(cors({
        origin: process.env.CLIENT_URL,
        credentials: true
    }))

    app.use(cookieParser())

}

module.exports = serverConfig