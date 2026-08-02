

//Get all users except the logged in user

import Message from "../models/Message.js";
import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import { io, userSocketMap } from "../lib/socket.js";

export const getUsersForSidebar = async (req, res) => {
  try {
    const userId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: userId } }).select("-password");

    // count number of unseen messages
    const unseenMessage = {};
    const promises = filteredUsers.map(async (user) => {
      const messages = await Message.find({ senderId: user._id, receiverId: userId, seen: false });
      if (messages.length > 0) {
        unseenMessage[user._id] = messages.length;
      }
    });
    await Promise.all(promises);
    res.json({ success: true, users: filteredUsers, unseenMessage });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message, users: [], unseenMessage: {} });
  }
};
//get all message for selected user
export const getMessages=async(req,res)=>{
try{
 const {id:selectedUserId}=req.params;
 const myId=req.user._id;

 const message=await Message.find({
  $or:[
   {senderId:myId,receiverId:selectedUserId},
   {senderId:selectedUserId,receiverId:myId},
  ]
 })
 await Message.updateMany({senderId:selectedUserId,receiverId:myId},
  {seen:true}
 );
 res.json({success:true,message})


}
  catch(error){
  console.log(error.message)
  res.json({success:false,message:error.message})
 }
}
//api to mark message as seen using message
export const markMessageAsSeen =async(req,res)=>{
 try{
  const {id} =req.params;
  await Message.findByIdAndUpdate(id,{seen:true})
  res.json({success:true})
 }
 catch(error){
  console.log(error.message);
  res.json({success:false,message:error.message})
 }
}


//send message to selected user
export const SendMessage=async(req,res)=>{
 try{
  const {text,image}=req.body;
  const receiverId=req.params.id;
  const senderId=req.user._id;

  let imageUrl;
  if(image){
    const uploadResponse=await cloudinary.uploader.upload(image)
    imageUrl=uploadResponse.secure_url;
  }
  const newMessage=await Message.create({text,image:imageUrl,receiverId,senderId})


  //emit the new message to the receiver's Socket
  const receiverSocketId=userSocketMap[receiverId];
  if(receiverSocketId){
    io.to(receiverSocketId).emit("newMessage",newMessage);
  }
  res.json({success:true,message:newMessage});

 }
 catch(error){
  console.log(error);
  res.json({success:false,message:error.message})
 }
}