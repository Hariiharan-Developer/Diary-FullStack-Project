const mongoose = require('mongoose')
const validator = require('validator')
const { default: isEmail } = require('validator/lib/isEmail')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'name is required'],
        trim:true,
        minlength:[3,'minimun 3 character required']
    },
    email:{
        type:String,
        required:[true,'email is required'],
        trim:true,
        validate:{
            validator:function(value){
                return validator.isEmail(value)
            },
            message:'invalid email address'
        }
    },
    password:{
        type:String,
        required:[true,'password is required'],
        trim:true,
        validate:{
            validator:function(value){
               return validator.isStrongPassword(value,{
                minLength:8,
                minUppercase:2,
                minLowercase:2,
                minNumbers:2,
                minSymbols:2
               })
            },
            message:'password should be strong'
        }
    }
},{timestamps:true})

module.exports = mongoose.model('User', userSchema)