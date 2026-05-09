const mongoose=require("mongoose");

const commentsSchema= new mongoose.Schema({
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    },

    postId:{
        type:mongoose.Types.ObjectId,
        ref:"Post",
        required:true
    },
    comment:{
        type:String,
        required:true
    }

},{timestamps:true})

module.exports=mongoose.model("Comment",commentsSchema)