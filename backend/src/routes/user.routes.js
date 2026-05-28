const express=require("express");
const multer=require("multer");

const userController=require("../controllers/user.controller");

const authMiddleware=require("../middlewares/auth.middleware");

const validationMiddleware=require("../middlewares/validation.middleware");
const { updateProfileValidator } = require("../validators/user.validator");

const upload=multer({
  storage:multer.memoryStorage(),
})

const router=express.Router();

router.get("/me",authMiddleware.authUser,userController.getMyProfile);

router.get("/profile/:username",authMiddleware.authUser,userController.getOthersProfile);

router.put("/update",authMiddleware.authUser,updateProfileValidator,validationMiddleware,userController.updateProfile);

router.delete("/delete",authMiddleware.authUser,userController.deleteProfile);

router.put("/update/profile",authMiddleware.authUser,upload.single("profile"),userController.updateProfilePicture);

router.post("/follow/:id",authMiddleware.authUser,userController.followUser);

router.post("/unfollow/:id",authMiddleware.authUser,userController.unfollowUser);

router.get("/followers",authMiddleware.authUser,userController.getFollowersList);

router.get("/following",authMiddleware.authUser,userController.getFollowingList);

module.exports=router;