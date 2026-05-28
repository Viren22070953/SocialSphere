const notificationModel=require('../models/notification.model');

const postModel=require('../models/post.model');
const userModel=require('../models/user.model');
const commentModel=require('../models/comment.model');

async function getNotifications(req,res){

  const userId=req.user.id;

  try{


    const notifications=await notificationModel.find({receiver:userId}).select("text").populate("sender", "username profile")

    .populate("post", "image caption")

    .sort({ createdAt: -1 });
      return res.status(200).json({
        message:"Notifications fetched successfully",
        notifications:notifications
      });

      

  }
  catch(error){
    res.status(500).json({ message: error.message });
  }

}

async function markAsRead(req,res){
  const userId=req.user.id;
  const notificationId=req.params.id;

  try{

    const notification=await notificationModel.findByIdAndUpdate({
      _id:notificationId,
      receiver:userId
    });

    if(userId!==notification.receiver.toString()){
      return res.status(403).json({
        message:"Unauthorized"
      })
    }

    if(!notification){
      return res.status(404).json({
        message:"Notification Not Found"
      })
    }

    notification.isRead=true;
    await notification.save();
    res.status(200).json({
      message:"Notification marked as read"
    })

  }
  catch(error){
    res.status(500).json({ message: error.message });
  }
}

async function deleteNotification(req,res){
  const notificationId=req.params.id;
  const userId=req.user.id;

  try{
    const notification=await notificationModel.findById(notificationId);

    if(notification.receiver.toString()!==userId){
      return res.status(403).json({
        message:"Unauthorized"
      })
    }

    await notificationModel.findByIdAndDelete(notificationId);

    return res.status(200).json({
      message:"Notification Deleted Successfully"
    })
  }
  catch(error){
    res.status(500).json({ message: error.message });
  }
}

module.exports={getNotifications ,markAsRead, deleteNotification }