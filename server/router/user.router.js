const express =require('express')
const { getUser, registerUser, loginUser } = require('../controller/user.controller')
const authMiddleware = require('../middleware/authMiddleware')
const userRouter = express.Router()

userRouter.get('/getUser',authMiddleware,getUser)
userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)

module.exports = userRouter