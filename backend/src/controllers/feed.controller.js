const postModel=require("../models/post.model");
const userModel=require("../models/user.model");
const commentModel=require("../models/comment.model");

async function getFeed(req,res){

  const currentUserId=req.user.id;
  try {

    const currentUser=await userModel.findById(currentUserId);

    const followingId=currentUser.following;

    const feedPosts=await postModel.find({
      userId:({$in:followingId})
    }).limit(2).populate("userId","username profile ").sort({
      createdAt:-1
    });

    const formattedPosts = feedPosts.map((post) => {
      return {
        _id: post._id,
        image: post.image,
        caption: post.caption,
        user: post.userId,
        createdAt: post.createdAt,

        likesCount: post.likes.length,
        commentsCount:post.comments.length
      }
    });

    return res.status(200).json({
      message:"Feed fetched successfully",
      posts:formattedPosts
    })


  } catch (error) {
    return res.status(500).json({
      message:"Error fetching feed",
      error:error.message
    })
  }

}

async function exploreFeed(req,res){

  try{
    const allPublicPosts=await postModel.find({}).limit(3).populate("userId","username profile").sort({
      createdAt:-1
    })

    //skip = (page - 1) * limit
    
    const formattedPosts=allPublicPosts.map((post)=>{
      return {
        _id: post._id,
        image: post.image,
        caption: post.caption,
        user: post.userId,
        createdAt: post.createdAt,

        likesCount: post.likes.length,
        commentsCount:post.comments.length
      }
    })

    return res.status(200).json({
      message:"Explore feed fetched successfully",
      posts:formattedPosts
    })
  } 
  catch (error) {
    return res.status(500).json({
      message:"Error fetching explore feed",
      error:error.message
    })
  }

}

module.exports={getFeed, exploreFeed}