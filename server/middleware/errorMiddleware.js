const errorMiddleware = (err,req,res,next)=>{
    const statusCode = err.status || 500
    const errMessage = err.message || 'Something went wrong'
    const errStack = process.env.NODE_ENV ==='production' ? null : err.stack
    return res.status(statusCode).json({success:false,message:errMessage,stack:errStack})
    
}

const notFound = (req,res,next)=>{
    const error = new Error(`Not Found -${req.originalUrl}`)
    res.status(404)
    next(error)
}
module.exports = {errorMiddleware,notFound}