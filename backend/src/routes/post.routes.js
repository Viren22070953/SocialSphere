const express=require('express');
const postController=require('../controllers/post.controller');

const authMiddleware=require('../middlewares/auth.middleware');

const validationMiddleware=require("../middlewares/validation.middleware");
const { createPostValidator, commentValidator } = require("../validators/post.validator");

const multer=require('multer');
const upload=multer({
  storage:multer.memoryStorage(),
})

const router=express.Router();

router.post("/create",authMiddleware.authUser,upload.single('image'),createPostValidator,validationMiddleware,postController.createPost);

router.post("/like/:postId",authMiddleware.authUser,postController.likePost);

router.post("/unlike/:postId",authMiddleware.authUser,postController.unlikePost);

router.delete("/delete/:postId",authMiddleware.authUser,postController.deletePost);

router.get("/post/:postId",authMiddleware.authUser,postController.getPostById);

router.post("/comment/:postId",authMiddleware.authUser,commentValidator,validationMiddleware,postController.commentPost);
module.exports=router;



