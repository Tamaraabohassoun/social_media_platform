const express=require("express");

const router=express.Router();

const id=require("../middlewares/id");

const asyncHandler=require("../utils/asyncHandler");

const commentController=require("../controllers/comment.controller");

router.delete("/:id",[id],asyncHandler(commentController.deleteComment))

module.exports=router