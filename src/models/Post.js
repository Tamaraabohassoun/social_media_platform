const mongoose=require("mongoose");
const { boolean } = require("webidl-conversions");

const postsSchema= new mongoose.Schema({
    
    body:{
        type:String,
        required:true
    },
    media:String,

    isPublic:{
        type:Boolean,
        default:true
    },
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User",
        required:true
    }
    

},{timestamps:true})

module.exports=mongoose.model("Post",postsSchema)