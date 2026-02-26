require('dotenv').config()
const express = require('express')
const { createServer } = require('node:http')
const { Server } = require('socket.io')
const serverConfig = require('./config/server.config')
const fs = require('fs').promises
const { EOL } = require('os')

const indexRouter = require('./routes/index.routes')
const chatHandler = require('./socket/chat.handler')

const app = express()
const httpServer = createServer(app)

const io = new Server(httpServer, {
    cors: {
        origin: 'http://localhost:5173',
        credentials: true,
    },
})

const PORT = process.env.PORT || 5000

serverConfig(app)

app.use('/api', indexRouter)

app.get('/status', (req, res) => {
    res.send('Hello World!')
})

app.get('/status-logs', async (req, res) => {
    try {
        await fs.appendFile('./data/logs.txt', `Status checked at ${new Date().toISOString()}` + EOL)
        res.send('API is working!')
        
    } catch (error) {
        console.error('Error logging status check:', error)
        res.status(500).send('Error logging status check')
    }
})

chatHandler(io)

httpServer.listen(PORT, () => {
    console.log('Server started on ', PORT)
})