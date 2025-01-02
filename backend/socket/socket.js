import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
const app=express();
const server=http.createServer(app);

const io=new Server(server,{
    cors:{
        origin:'*',
        methods:['GET','POST'],
        credentials:true
    }
});

const connectedUsers=new Map();

const getSocketUsers=(users)=>{
    console.log("connectedUsers :",connectedUsers.keys());
   
   const chatUsers = Array.from(connectedUsers).filter(([key, value]) =>
    users.some(user => user._id === key)
  );
 
    return chatUsers.map(([key,value])=>({userId:key,socketId:value.socketId}));
}

io.on('connection',(socket)=>{
    console.log("socket started")
    socket.on('setup',(userData)=>{
        console.log(`User setup for: ${userData._id}`);
        connectedUsers.set(userData._id,{...userData,socketId:socket.id});
        socket.join(userData._id);//ondisconnect the room automatically remove the userData._id so no need to manually remove
        socket.emit('connected');
    });

   socket.on('disconnect',()=>{
    connectedUsers.forEach((item,key)=>{
        if(item.socketId===socket.id){
            connectedUsers.delete(key);
            console.log(`User disconnected: ${key}`);
        }
    })
   })
})

export {
    app, getSocketUsers, io, server
};

