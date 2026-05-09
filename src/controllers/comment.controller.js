const Comment=require("../models/Comment");

class CommentController{

    deleteComment=async(req,res)=>{

        const commentId=req.params.id;

        const comment=await Comment.findById(commentId);

        if(!comment) return res.status("Not Found");

        const {userId}=req.body;

        if(comment.userId.toString()!==userId) return res.status(400).json("You Cant delete this comment")

        await Comment.findByIdAndDelete(commentId)

        res.status(200).json("Comment Deleted")
        

    }
}

module.exports= new CommentController()