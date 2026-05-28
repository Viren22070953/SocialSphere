const mongoose =require("mongoose")

const userSchema=new mongoose.Schema({

    username:{

      type:String,
      required:true,
      unique:true

    },
    email:{
      type:String,
      required:true,
      unique:true
      
    },
    password:{
      type:String,
      required:true

    },
    profile:{
      type:String
    },

    bio:{
      type:String
    },

    resetPasswordToken:
    
    
    {
      type:String,
    },

    resetPasswordExpires:{
      type:Date
    },

    followers:[
      {
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
      }
    ],

    following:[
      {
         type:mongoose.Schema.Types.ObjectId,
         ref:"user"
      }
    ]

},{timestamps:true})

const userModel=mongoose.model("user",userSchema);

module.exports=userModel;