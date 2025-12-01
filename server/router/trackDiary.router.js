const express =require('express')
const { getDiary, createDiary, updateDiary, deleteDiary } = require('../controller/trackDiary.controller')
const authMiddleware = require('../middleware/authMiddleware')
const diaryRouter = express.Router()

diaryRouter.get('/',authMiddleware,getDiary)
diaryRouter.post('/',authMiddleware,createDiary)
diaryRouter.put('/:id',authMiddleware,updateDiary)
diaryRouter.delete('/:id',authMiddleware,deleteDiary)

module.exports = diaryRouter