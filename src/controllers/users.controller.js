const User=require("../models/User")
const Post=require("../models/Post")

class UserController{

    createUser=async(req,res)=>{
        const{username,email,age,bio}=req.body;

        const createUser=await User.create({username,email,age,bio});

        res.status(201).json(createUser)

    }

    getUserById=async(req,res)=>{
        const id=req.params.id;

        const user=await User.findById(id);

        res.status(200).json(user)

    }

    updateUser=async(req,res)=>{
        const id=req.params.id;

        const user=await User.findById(id);

        if(!user) return res.status(404).json("Not Found ")

        const {age,bio}=req.body;

        user.age=age || user.age
        user.bio=bio || user.bio

        await user.save()

        res.status(200).json(user)


    }

    deleteUser=async(req,res)=>{
        const id=req.params.id;

        const user=await User.findById(id);

        if(!user) return res.status(404).json("Not Found")

        await User.findByIdAndDelete(id)

        res.status(200).json("Deleted")


    }

    getOneUserWithAllPosts=async(req,res)=>{
        const userId=req.params.id;

        const user=await User.findById(userId);

        if(!user) return res.status(404).json("Not Found User");

        const posts=await Post.find({userId:userId});

        if(!posts) return res.status(404).json("Not Found Posts");

        res.status(200).json({
            user,
            posts:posts
        })
    }
}

module.exports=new UserController()