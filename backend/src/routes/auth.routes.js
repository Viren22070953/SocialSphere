const express=require("express")
const authController=require('../controllers/auth.controller')
const multer=require("multer");

const validationMiddleware=require("../middlewares/validation.middleware");
const { registerValidator, loginValidator, forgotPasswordValidator, resetPasswordValidator } = require("../validators/auth.validator");

const upload=multer({
  storage:multer.memoryStorage()
})

const router=express.Router();

router.post("/register" , upload.single("profile"), registerValidator,validationMiddleware, authController.registerUser);

router.post("/login", loginValidator,validationMiddleware, authController.loginUser);

router.post("/logout",authController.logoutUser);

router.post("/forgot-password", forgotPasswordValidator,validationMiddleware,authController.forgotPassword);

router.post("/reset-password/:token",resetPasswordValidator,validationMiddleware,authController.resetPassword);
module.exports=router;