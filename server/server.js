const express = require('express')
const colors = require('colors')
const dotenv = require('dotenv').config()

//Middleware :
const app = express()
app.use(express.json())
app.use(express.urlencoded({extended:false}))

const port = process.env.PORT || 4242

app.listen(port,()=>{
    console.log(`server listening on the port http://loclhost:${port}`.green)
})