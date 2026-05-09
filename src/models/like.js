const mongoose=require("mongoose");

const likesSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    },
    postId:{
        type:mongoose.Types.ObjectId,
        ref:"Post",
        required:true
    }

},{timestamps:true})

module.exports=mongoose.model("Like",likesSchema)