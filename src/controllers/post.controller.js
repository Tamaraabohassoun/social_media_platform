const Post=require("../models/Post");
const Comment=require("../models/Comment");
const like=require("../models/like")


class PostController{

    createPost=async(req,res)=>{

        const {userId,body}=req.body;

        const createPost=await Post.create({userId,body})

        res.status(201).json(createPost)
        


    }

    getPostById=async(req,res)=>{
        const id=req.params.id;

        const post=await Post.findById(id);

        if(!post) return res.status(404).json("Not Found")

        res.status(200).json(post)
    }

    updatePost=async(req,res)=>{
        const id=req.params.id;

        const post=await Post.findById(id);

        if(!post) return res.status(404).json("Not Found")

        const {body,isPublic}=req.body;
        
        post.body=body || post.body

        post.isPublic=isPublic || post.isPublic

        await post.save()

        res.status(200).json(post)
    }

    deletePost=async(req,res)=>{
        const id=req.params.id;

        const post=await Post.findById(id);

        if(!post) return res.status(404).json("Not Found");

        await Post.findByIdAndDelete(id)

        await res.status(200).json("Deleted")
    }

    addComment=async(req,res)=>{
        const postId=req.params.id;

        const post=await Post.findById(postId);

        if(!post) return res.status(404).json("Not Found");

        const {userId,comment}=req.body;

        const createComment=await Comment.create({userId,comment,postId:postId});

        res.status(201).json(createComment)


    }

    getAllCommentsWithUserName=async(req,res)=>{
        const postId=req.params.id;
        
        const comments=await Comment.find({postId}).populate("userId","username");

        res.status(200).json(comments)


    }

    createLikeInOnePost=async(req,res)=>{
        const postId=req.params.id;

        const post=await Post.findById(postId);

        if(!post) return res.status(404).json("Not Found");

        const {userId}=req.body;

        const validate=await like.findOne({postId,userId});

        if(validate) return res.status(400).json("User already liked this post")

        const createLike=await like.create({userId,postId});

        res.status(201).json("Liked added Successfully")

    }

    deleteLike=async(req,res)=>{
        const postId=req.params.id;

        const {userId}=req.body;

        const unLike=await like.findOne({postId,userId});

        if(!unLike) return res.status(404).json("Like Not Found")

        await like.findOneAndDelete({postId,userId});

        res.status(200).json("unLike Succesffully")



    }

    getTheTotalLikeCount=async(req,res)=>{
        const postId=req.params.id;

        const post=await Post.findById(postId)

        if(!post) return res.status(404).json("Post Not Found")

        const likes=await like.find({postId}).populate("userId","username")

        if(!likes) return res.status(404).json("Post Not Found")

        const count= likes.length

        res.status(200).json({totalLike:count,likes})
    }
}

module.exports= new PostController()