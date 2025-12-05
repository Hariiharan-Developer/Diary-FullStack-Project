const express = require('express')
const colors = require('colors')
const userRouter = require('./router/user.router')
const {errorMiddleware,notFound} = require('./middleware/errorMiddleware')
const connectDb = require('./config/db')
const diaryRouter = require('./router/trackDiary.router')
const dotenv = require('dotenv').config()
const app = express()
const cors = require('cors')
//cors policy :
app.use(cors({
    origin:'http://localhost:5173',
    methods:['GET','POST','PUT','DELETE'],
    credentials:true
}))

//Middleware :
const port = process.env.PORT || 4242
app.use(express.json())
app.use(express.urlencoded({extended:false}))

//Database :
connectDb()

//API'S End Point :
app.use('/api/user',userRouter)
app.use('/api/diary',diaryRouter)



//Error middleware :
app.use(notFound)
app.use(errorMiddleware)
app.listen(port,()=>{
    console.log(`server listening on the port http://localhost:${port}`.green)
})