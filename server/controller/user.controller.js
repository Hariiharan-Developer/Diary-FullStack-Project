const asyncHandler = require('express-async-handler')
const User = require('../model/userModel')
const validator = require('validator')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// 1.Get Method :
const getUser =asyncHandler(async(req,res)=>{
    const user = await User.findById(req.user.id).select('-password')
    res.status(200).json({success:true,message:'user fetched',data:user})
})
// 2.Register Method :
const registerUser =asyncHandler(async(req,res)=>{
    const {name,email,password} = req.body
    if(!name || ! email || !password){
        throw new Error(' all fields are required')
    }

    const userExist = await User.findOne({email})
    if(userExist){
        throw new Error('user already exist')
    }
       if(!validator.isEmail(email)) {
           throw new Error('invalid email address')
       }
    
   if(!validator.isStrongPassword(password,{
            minLength:8,
            minUppercase:2,
            minLowercase:2,
            minSymbols:2,
            minNumbers:2
   })){
       throw new Error('password should be strong must contain 8 character $ 2 uppercase lowercase symbol & number')
   }
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password,salt)
    const newUser = await User.create({name,email,password:hashedPassword})
    const token = genToken(newUser.id)
    newUser.token = token 
    await newUser.save()
    res.status(200).json({success:true,message:'user registerd',data:{
        id:newUser._id,
        name:newUser.name,
        email:newUser.email,
        token:newUser.token
    }})
})
//Login Method :
const loginUser =asyncHandler(async(req,res)=>{
    const {email,password} = req.body
    if(!email || !password){
        throw new Error('All fields are required')
    }
    const user = await User.findOne({email})
  
    if(!user){
        throw new Error('user not found')
    }
    const isPassword = await bcrypt.compare(password,user.password)
    if(!isPassword){
        throw new Error('invalid password')
    }
    const token = genToken(user._id)
    user.token = token
    await user.save()
    res.status(200).json({success:true,message:'user loged-in',data:{
        id:user._id,
        name:user.name,
        email:user.email,
        token:user.token
    }})
})

const genToken = (id)=>{
   return jwt.sign({id},process.env.JWT_SECRET,{expiresIn:'1d'})
}

module.exports = {
    getUser,
    registerUser,
    loginUser
}