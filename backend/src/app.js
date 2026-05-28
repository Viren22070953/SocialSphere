require("dotenv").config();
const express=require("express");

const authRoutes=require("./routes/auth.routes")
const userRoutes=require("./routes/user.routes")
const postRoutes=require("./routes/post.routes")
const feedRoutes=require("./routes/feed.routes")

const notificationRoutes=require("./routes/notification.routes")

const cookieParser=require("cookie-parser");

const app=express();
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth',authRoutes);
app.use('/api/user',userRoutes);
app.use('/api/post',postRoutes);
app.use('/api/feed',feedRoutes);
app.use('/api/notification',notificationRoutes);

app.get("/",(req,res)=>{
  res.send("Welcome to the Instagram Clone API");
})

module.exports=app;