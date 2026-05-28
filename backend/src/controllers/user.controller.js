const userModel=require("../models/user.model");

const jwt=require("jsonwebtoken");

const bcrypt=require("bcryptjs");

const {uploadFile}=require("../services/storage.services");

const notificationModel=require('../models/notification.model');

async function getMyProfile(req,res){

  try {
    const user=await userModel.findById(req.user.id).select("-email -password -resetPasswordToken -resetPasswordExpires");

    if(!user){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    res.status(200).json({
      user
    })

  } catch (error) {
    return res.status(401).json({
      message:"Invalid Token"
    })
  }


}

async function getOthersProfile(req,res){

  try{

    const {username}=req.params;

    const user=await userModel.findOne({
      username
    }).select("-email -password -resetPasswordToken -resetPasswordExpires"); 

    if(!user){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    return res.status(200).json({
      user
    })
  
  }

  catch(error){
    return res.status(500).json({
      message:"Server Error"
    })
  }

}

async function updateProfile(req,res){
  try{
    const {username,bio}=req.body;

    const user=await userModel.findByIdAndUpdate(req.user.id).select("-email -password -resetPasswordToken -resetPasswordExpires");

    user.username=username || user.username;
    user.bio=bio || user.bio;

    res.status(200).json({
      user
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message:error.message
    })
  }
}

async function updateProfilePicture(req,res){
  try{
    const file=req.file;
    if(!file){
      return res.status(400).json({
        message:"No file uploaded"
      })
    }

    const result=await uploadFile(file.buffer.toString("base64"));
    const user=await userModel.findById(req.user.id)

    if(!user){
      return res.status(404).json({
        message:"User Not Found"
      })
    }
    user.profile=result.url;
    await user.save();
    return res.status(200).json({
      message:"Profile Picture Updated Successfully",
      profile:result.url
    })
  }
  catch(error){
    return res.status(500).json({
      message:error.message
    })
  }
}

async function deleteProfile(req,res){
  try{
    await userModel.findByIdAndDelete(req.user.id);

    return res.status(200).json({
      message:"User Deleted Successfully"
    })
  }
  catch(error){
    return res.status(500).json({
      message:error.message
    })
  }
}

async function followUser(req,res){

  const currentUserId=req.user.id;
  const targetUserId=req.params.id;

  try{

    const userToFollow=await userModel.findById(targetUserId);
    const currentUser=await userModel.findById(currentUserId);

    if(!userToFollow){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    if(userToFollow.followers.includes(currentUserId)){
      return res.status(400).json({
        message:"You already follow this user"
      })
    }

    userToFollow.followers.push(currentUserId);
    currentUser.following.push(targetUserId);

    await userToFollow.save();
    await currentUser.save();

    await notificationModel.create({
      text:"You have a new follower",
      sender:currentUserId,
      receiver:targetUserId,
      type:"follow"
    })
    

    return res.status(200).json({
      message:"User Followed Successfully"
    })
    
    


  }
  
  catch(error){
    return res.status(500).json({
      message:error.message
    })
  }



}

async function unfollowUser(req,res){
  const targetUserId=req.params.id;
  const currentUserId=req.user.id;

  try{
    const userToUnfollow=await userModel.findById(targetUserId);
    const currentUser=await userModel.findById(currentUserId);

    if(!userToUnfollow){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    if(!userToUnfollow.followers.includes(currentUserId)){
      return res.status(400).json({
        message:"You do not follow this user"
      })
    }

    userToUnfollow.followers=userToUnfollow.followers.filter(id=>id.toString()!==currentUserId);
    currentUser.following=currentUser.following.filter(id=>id.toString()!==targetUserId);

    await userToUnfollow.save();
    await currentUser.save();

    return res.status(200).json({
      message:"User Unfollowed Successfully"
    })


  }
  catch(error){
    return res.status(500).json({
      message:error.message
    })
  }

}

async function getFollowersList(req,res){
  const userId=req.user.id;

  try{
    const currentUser=await userModel.findById(userId).populate("followers","username profile");

    if(!currentUser){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    return res.status(200).json({
      followers:currentUser.followers
    })

  }
  catch(error){
    return res.status(500).json({
      message:error.message
    })
  }

}

async function getFollowingList(req,res){
  const userId=req.user.id;

  try{
    const currentUser=await userModel.findById(userId).populate("following","username profile");

    if(!currentUser){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    return res.status(200).json({
      following:currentUser.following
    })
  }
  catch(error){
    return res.status(500).json({
      message:error.message
    })
  }
}

module.exports={getMyProfile
  ,getOthersProfile,
  updateProfile,
  deleteProfile,
  updateProfilePicture,
  followUser,
  unfollowUser,
  getFollowersList,
  getFollowingList}