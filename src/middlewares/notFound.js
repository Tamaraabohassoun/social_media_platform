const notFound=(req,res,next)=>{
    res.status(404).json("This Rouet Not Found")
}

module.exports=notFound