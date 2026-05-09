const express=require("express");

const router=express.Router();

const id=require("../middlewares/id");

const asyncHandler=require("../utils/asyncHandler");

const userController=require("../controllers/users.controller");


router.post("/",asyncHandler(userController.createUser));

router.put("/:id",[id],asyncHandler(userController.updateUser));

router.delete("/:id",[id],asyncHandler(userController.deleteUser));

router.get("/:id/posts",[id],asyncHandler(userController.getOneUserWithAllPosts));

router.get("/:id",[id],asyncHandler(userController.getUserById));

module.exports=router