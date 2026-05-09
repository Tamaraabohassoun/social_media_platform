const mongoose=require("mongoose");

const usersSchema= new mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true

    },
    age:{
        type:Number,
        required:true
    },
    bio:{
        type:String,
        default:"Share a few details with your followers"
    }

},{timestamps:true})

module.exports=mongoose.model("User",usersSchema)