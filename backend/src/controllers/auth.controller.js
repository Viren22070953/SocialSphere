const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const sendMail = require("../services/mail.services");
const crypto = require("crypto");
const {uploadFile}=require("../services/storage.services")


async function registerUser(req,res){

  let profileUrl = "";

  if (req.file) {
    const result = await uploadFile(
      req.file.buffer.toString("base64")
    );

    profileUrl = result.url;
  }

  try{

    const {username,email,password,profile,bio}=req.body;

    const isUserAlreadyExists=await userModel.findOne({
      $or:[
        {username},
        {email}
      ]
    })

    if(isUserAlreadyExists){
      return res.status(409).json({
        message:"User Already Exist"
      })
    }

    const hash=await bcrypt.hash(password,10);

    const user=await userModel.create({
      username,
      email,
      password:hash,
      profile:profileUrl,
      bio

    })

    const token=jwt.sign({
      id:user._id
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(201).json({
      message:"User Registered Succesfully",
      user
    })

  }

  catch (error) {

    console.log(error);
    return res.status(500).json({
      message:"Something went wrong"
    })
  }





}

async function loginUser(req,res){

  try{

    const {username,email,password}=req.body;

    const user =await userModel.findOne({
      $or:[
        {username},
        {email}
      ]

    })

    if(!user){
      return res.status(404).json({
        message:"User Not Found"
      })
    }

    const isPasswordCorrect=await bcrypt.compare(password,user.password);

    if(!isPasswordCorrect){
      return res.status(401).json({
        message:"Invalid Credentials"
      })
    }

    const token=jwt.sign({
      id:user._id
    },process.env.JWT_SECRET);

    res.cookie("token",token);

    res.status(201).json({
      message:"User Logged In Succesfully",
      user:{
        id:user._id,
        username:user.username,
        email:user.email,
        profile:user.profile,
        bio:user.bio
      }
    })

  }
  catch (error) {

    console.log(error);
    return res.status(500).json({
      message:"Something went wrong"
    })
  }

}

async function logoutUser(req,res){

  await res.clearCookie("token");

  res.status(200).json({
    message:"User Logged Out Succesfully"
  })

}

async function forgotPassword(req,res){
  
  const {email} =req.body;

  const user=await userModel.findOne({
    email
  })

  if(!user){
    return res.status(400).json({
      message:"If email is present , you will receive a password reset link"
    })
  }
   try{

    const resetToken=crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken=resetToken;
    user.resetPasswordExpires=Date.now()+ 10*60*1000; // 10 minutes

    await user.save();

    const resetLink=`http://localhost:3000/reset-password/${resetToken}`;

    await sendMail(
      user.email,
      "Password Reset Request",
      `<h3>Password Reset</h3>
      <p>Click below link to reset your password</p>
      <a href="${resetLink}"> ${resetLink} </a>`

    )

    return res.status(200).json({
      message:"Password reset link sent to your email successfully",
      resetToken:resetToken
    })

   }

   catch(error){
    
    return res.status(500).json({
      message:"Something went wrong"
    })
   }
  
}

async function resetPassword(req,res){
   const {token}=req.params;
   const {password}=req.body;

   const user=await userModel.findOne({
    resetPasswordToken:token,
    resetPasswordExpires:{$gt:Date.now()}
   })

   if(!user){
    return res.status(400).json({
      message:"Invalid or Expired Token"
    })
   }

   try{
    const hash=await bcrypt.hash(password,10);

    user.password=hash;

    user.resetPasswordToken=undefined;
    user.resetPasswordExpires=undefined;
    await user.save();

    return res.status(200).json({
      message:"Password reset successfully"
    })
   }
   
   catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Something went wrong"
    });

  }
}

module.exports={registerUser,loginUser,logoutUser,forgotPassword,resetPassword};
