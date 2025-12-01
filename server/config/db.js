const mongoose = require('mongoose')
const asyncHandler = require('express-async-handler')

const connectDb = asyncHandler(async()=>{
     try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log(`Database connected: ${mongoose.connection.name}`.cyan)
     } catch (error) {
        throw new Error ('Database conection error')
        console.error(`Database Error: ${error.message}`.red.bold)
     }
})

module.exports = connectDb