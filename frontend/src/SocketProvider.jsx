import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { io } from 'socket.io-client';

const SocketContext = createContext();

const SocketProvider = ({ children}) => {
    const [isUserAvaiable,setIsUserAvailable]=useState(false);
    const [userData,setUserData]=useState(null);
    const socket = useMemo(() => {
        // if(!isUserAvaiable) return null
        try {
            const socketIo = io('http://localhost:5000', {
                transports: ['websocket', 'polling'], // Allow fallback to polling
                timeout: 5000, // Timeout after 5 seconds
            });

            console.log("Soket 1")

            socketIo.on('connect', () => {
                console.log("Socket connected:", socketIo.id);
                if (isUserAvaiable) socketIo.emit('setup',userData);
                // socketIo.emit('setup',userData)
            console.log("Soket 2")
            });

            socketIo.on('disconnect', () => {
                console.log("Socket disconnected");
            console.log("Soket 3")

            });
            console.log("Soket 4")

            socketIo.on('connect_error', (error) => {
                console.error("Socket connection error:", error.message);
            });

            return socketIo;
        } catch (error) {
            console.error("Socket initialization failed:", error.message);
            return null; // Return null if socket connection fails
        }
    }, [isUserAvaiable]);
    console.log("Soket 5")

    console.log("isUserAvaiable :",isUserAvaiable);



    useEffect(()=>{
      return ()=>{
        if(socket){
            socket.disconnect();
            console.log("Socket disconnected");
        }
      }
    },[socket]);

    return (
        <SocketContext.Provider value={{socket,isUserAvaiable,setIsUserAvailable,userData,setUserData}}>
            {children}
        </SocketContext.Provider>
    );
};

export default SocketProvider;
export const useSocket = () => useContext(SocketContext);


