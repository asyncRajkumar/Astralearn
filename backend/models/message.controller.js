import { getSocketUsers, io } from "../socket/socket.js";
import Chat from "./chat.model.js";
import Message from "./message.model.js";

const addMessage=async(req,res)=>{
    try {
        const {chatId,msgtext,users}=req.body;
        const message=await Message.create({
            sender:req.user._id,
            chat:chatId,
            content:msgtext,
        });
       const data= getSocketUsers(users);
       const membersSocketIds=[];
       data.forEach((item)=>{
        if (item.userId.toString() !== req.user._id.toString()) {
            membersSocketIds.push(item.socketId)
          }

       })
       membersSocketIds.forEach((socketId)=>{
        io.to(socketId).emit('addedNewMessage',{
             message
       })
       })
        await Chat.findByIdAndUpdate({_id:chatId},{$push:{latestMessage:message._id}});
        res.status(201).json({status:"success",message:'Message sent',message});
        
    } catch (error) {
        res.status(500).json({status:'error',message:"Internal server error"});
    }
}

export {
    addMessage
};
