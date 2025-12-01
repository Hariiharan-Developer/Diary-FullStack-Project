const Diary = require('../model/trackDiary.model')
const asyncHandler = require('express-async-handler')

// 1.Get method :
const getDiary = asyncHandler(async(req,res)=>{
    const diary = await Diary.find({user:req.user.id})
    res.status(200).json({success:true,message:'diary fetched',data:diary})
})
// 2.Post method :
const createDiary = asyncHandler(async(req,res)=>{
    const {text} = req.body
    if(!text){
        res.status(404)
        throw new Error ('text field is required')
    }
    const diary = await Diary.create({text,user:req.user.id})
    
    res.status(200).json({success:true,message:'diary created',data:diary})
})
// 3.Put method :
const updateDiary = asyncHandler(async(req,res)=>{
    const {id} = req.params
    const {text} = req.body
    if(!id){
        throw new Error('id is required')
    }
    const findDiary = await Diary.findById(id)
 if(!findDiary){
        throw new Error('diary not found')
    }
    if(findDiary.user.toString() !==req.user.id){
        throw new Error('not authorized to edit this')
    }
    const updateDiary = await Diary.findByIdAndUpdate(id,{text},{new:true})
    res.status(200).json({success:true,message:'diary updated',data:updateDiary})
})
// 4.delete method :
const deleteDiary = asyncHandler(async(req,res)=>{
    const {id} =req.params
    if(!id){
        throw new Error('id id required')
    }
    const findDiary = await Diary.findById(id)
    if(!findDiary){
        throw new Error('diary not found')
    }
    if(findDiary.user.toString() !==req.user.id){
        throw new Error('not authorized to delete this task')
    }
    const deleteDiary = await Diary.findByIdAndDelete(id)
    res.status(200).json({success:true,message:'diary deleted'})
})

module.exports = {
    getDiary,
    createDiary,
    updateDiary,
    deleteDiary
}

