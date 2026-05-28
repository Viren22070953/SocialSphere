const express=require("express");

const feedController=require("../controllers/feed.controller");

const authMiddleware=require("../middlewares/auth.middleware");

const router=express.Router();

router.get("/feed",authMiddleware.authUser,feedController.getFeed);

router.get("/explore",authMiddleware.authUser,feedController.exploreFeed);

module.exports=router;