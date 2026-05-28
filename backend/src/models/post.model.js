const mongoose=require('mongoose');

const postSchema=new mongoose.Schema({

  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user"
  },

  image:{
    type:String,
    
  },

  caption:{
    type:String
  },

  hashtag:[{
    type:String
  }],

  likes:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:"user"
    }
  ],

  comments:[
    {
      type:mongoose.Schema.Types.ObjectId,
      ref:"comments"
    }
  ]

  

})

const postModel=mongoose.model("post",postSchema);

module.exports=postModel;