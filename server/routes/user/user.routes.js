const bcrypt = require('bcrypt')
const router = require('express').Router()
const { Users } = require('../../db/models')
const generateToken = require('../../utils/generateToken')
const cookieConfig = require('../../config/cookie.config')
const verifyAccessToken = require('../../middleware/verifyAccessToken')


router.get('/', verifyAccessToken, (req, res) => {
    const { user } = res.locals
    res.json({message: 'OK', user })
})

router.post('/register', async (req, res) => {
    
    const { login, email, password } = req.body

    if(!(login && email && password)){
        res.status(409).json({ message: 'Неполные данные'})
        return
    }

    try {

        const hashedPassword = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS))


        const [ user, isCreated ] = await Users.findOrCreate({
            where: {
                email
            },
            defaults:{
                login, email, password: hashedPassword
            },
        })

        if(!isCreated){
            res.status(400).json({message: 'Пользователь с таким email создан'})
            return
        }

        const sendUser = user.get()

        delete sendUser.password
        delete sendUser.updatedAt
        delete sendUser.createdAt

        const { accessToken, refreshToken } = generateToken({ user: sendUser})


        res
            .cookie('refreshToken', refreshToken, cookieConfig)
            .json({message: 'Проходи, дорогой', user: sendUser, accessToken})
    } catch (error) {
        console.log('Упала ручка register', error)
        res.status(500).json({message: 'Упала ручка register'})
    }

   
})

router.post('/login', async (req, res) => {
    const { email, password } = req.body

    if(!(email && password)){
        res.status(409).json({ message: 'Неполные данные'})
        return
    }

    try {
        
        const user = await Users.findOne({ where: { email }})

        if(!user){
            res.status(404).json({message: 'Пользователь не найден'})
            return
        }

        const isValidPassword = await bcrypt.compare(password, user.password)

        if(!isValidPassword){
            res.status(400).json({message: 'Неверный пароль'})
            return
        }

        const sendUser = user.get()

        delete sendUser.password
        delete sendUser.updatedAt
        delete sendUser.createdAt

        const { accessToken, refreshToken } = generateToken({ user: sendUser})


        res
            .status(200)
            .cookie('refreshToken', refreshToken, cookieConfig)
            .json({message: 'Проходи, дорогой', user: sendUser, accessToken}, )

    } catch (error) {
        console.log('Упала ручка login', error)
        res.status(500).json({message: 'Упала ручка login'})
    }
})

router.post('/logout', (req, res) => {
    res.clearCookie('refreshToken').json({message: 'OK'})
})

module.exports = router