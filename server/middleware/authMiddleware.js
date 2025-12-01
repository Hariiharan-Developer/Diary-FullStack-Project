const jwt = require('jsonwebtoken')
const User =require('../model/userModel')
const asyncHandler = require('express-async-handler')

const authMiddleware = asyncHandler(async(req,res,next)=>{

    const authHeader = req.headers.authorization
    if(!authHeader || !authHeader.startsWith('Bearer ') ){
        throw new Error('no token passed access denied')
    }
    const token = authHeader.split(' ')[1]
    const decoded = jwt.verify(token,process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id).select('-password')
    next()
})

module.exports = authMiddleware