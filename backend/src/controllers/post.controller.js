const postModel=require('../models/post.model');
const {uploadFile}=require("../services/storage.services")
const userModel=require('../models/user.model');

const commentModel=require('../models/comment.model');
const notificationModel=require('../models/notification.model');

async function createPost(req,res){

  try{

    const userId=req.user.id;

    let profileUrl = "";

    if (req.file) {
      const result = await uploadFile(
        req.file.buffer.toString("base64")
      );

      profileUrl = result.url;
    }

    const caption=req.body.caption;
    const hashtag=req.body.hashtag;

    const post=await postModel.create({
      userId,
      image:profileUrl,
      caption:caption,
      hashtag:hashtag,
      "likes":[],
      'comments':[]
    })
    res.status(201).json({
      message:"Post created successfully",
      post:post
    });
  } 
  catch (error) {

    res.status(500).json({ message: error.message });
  }

}

async function likePost(req,res){

  try{
    const userId=req.user.id;
    const postId=req.params.postId;

    const post=await postModel.findById(postId);

    if(!post){
      return res.status(404).json({
        message:"Post not found"
      });
    }

    if(post.likes.includes(userId)){
      return res.status(400).json({
        message:"Post already liked by the user"
      });
    }

    post.likes.push(userId);
    await post.save();

    if (post.userId.toString() !== userId) {
      const notification = await notificationModel.create({
        text: "Your post has a new like",
        sender: userId,
        receiver: post.userId,
        type: "like",
        post: postId
      });

      console.log("notification created:", notification);
    }

    return res.status(200).json({
      message:"Post liked successfully"
    });
    
  }

  catch(error){
    return res.status(500).json({ message: error.message });
  }
}

async function unlikePost(req,res){
  try{
    const userId=req.user.id;
    const postId=req.params.postId;

    const post=await postModel.findById(postId);

    if(!post.likes.includes(userId)){
      return res.status(400).json({
        message:"Post not liked by the user"
      });
    }
    post.likes=post.likes.filter(id=>id.toString()!==userId);
    await post.save();
    return res.status(200).json({
      message:"Post unliked successfully"
    });
  }
  catch(error){
    return res.status(500).json({ message: error.message });
  }
}

async function deletePost(req,res){

  try{
    const postId=req.params.postId;
    const userId=req.user.id;

    const post=await postModel.findById(postId);

    if(!post){
      return res.status(404).json({
        message:"Post not found"
      });
    }

    if(post.userId.toString()!==userId){
      return res.status(403).json({
        message:"Unauthorized to delete the post"
      });
    }

    await postModel.findByIdAndDelete(postId);

    return res.status(200).json({
      message:"Post deleted successfully"
    });
  }

  catch(error){
    return res.status(500).json({ message: error.message });
  }

}


async function getPostById(req,res){

  const postId=req.params.postId;

  try{
    const post=await postModel.findById(postId).populate("userId","username profile");

    if(!post){
      return res.status(404).json({
        message:"Post not found"
      });
    } 

    return res.status(200).json({
      message:"Post fetched successfully",
      post:post
    });
  }
  catch(error){
    return res.status(500).json({ message: error.message });
  }
}

async function commentPost(req,res){
  const userId=req.body.userId;
  const postId=req.params.postId;

  try{
    const post=await postModel.findById(postId);
    if(!post){
      return res.status(404).json({
        message:"Post not found"
      });
    }

    const comment=await commentModel.create({
      text:req.body.text,
      userId:userId,
      postId:postId
    });

    post.comments.push(comment._id);
    await post.save();

    if(post.userId.toString()!==userId){
      await notificationModel.create({
        text:"Your post has a new comment",
        sender:userId,
        receiver:post.userId,
        type:"comment",
        post:postId
      });
    }
    return res.status(201).json({
      message:"Comment added successfully",
      comment:comment
    });

  }
  catch(error){
    return res.status(500).json({ message: error.message });
  }
} 

module.exports={
  createPost,
  likePost,
  unlikePost,
  deletePost,
  getPostById,
  commentPost
}
 
