const express =require("express");

const router=express.Router();

const id=require("../middlewares/id");

const asyncHandler=require("../utils/asyncHandler");

const postController=require("../controllers/post.controller");

router.post("/",asyncHandler(postController.createPost));

router.put("/:id",[id],asyncHandler(postController.updatePost));

router.delete("/:id",[id],asyncHandler(postController.deletePost));

router.post("/:id/comments",[id],asyncHandler(postController.addComment));

router.get("/:id/comments",[id],asyncHandler(postController.getAllCommentsWithUserName));

router.post("/:id/like",[id],asyncHandler(postController.createLikeInOnePost));

router.delete("/:id/like",[id],asyncHandler(postController.deleteLike));

router.get("/:id/like",[id],asyncHandler(postController.getTheTotalLikeCount));

router.get("/:id",[id],asyncHandler(postController.getPostById));

module.exports=router
