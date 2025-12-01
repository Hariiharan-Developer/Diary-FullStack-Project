const mongoose = require('mongoose')
const validator =require('validator')

const trackDiary = new mongoose.Schema({
    text:{
        type:String,
        required:[true,'diary text field required'],
        trim:true,
        validate:{
            validator:function(value){
                return validator.isLength(value,{min:10})
            },
            message:'text must be atleast 10 character'
        }
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    }
},{timestamps:true})

module.exports = mongoose.model('Diary' ,trackDiary)