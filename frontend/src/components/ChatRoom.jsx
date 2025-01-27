import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { ArrowLeft, Menu, Send, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { axiosInstance } from '../lib/axios';
import { useSocket } from '../SocketProvider';
import NewGroup from './NewGroup';

const ChatRoom = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeChat, setActiveChat] = useState({});
  const [activeMessages, setActiveMessages] = useState([]);
  const [openNewGroupSelector, setOpenNewGroupSelector] = useState(false);
  const [message, setMessage] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const [connections, setConnections] = useState([]);
  const [chatGroups, setChatGroups] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const { socket } = useSocket();
  const { data: authUser } = useQuery({ queryKey: ["authUser"] });

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages]);

  useEffect(() => {
    if (selectedUser) {
      scrollToBottom();
      // Hide sidebar on mobile when a chat is selected
      if (window.innerWidth < 768) {
        setShowSidebar(false);
      }
    }
  }, [selectedUser]);

  const handleSendMessage = async(e) => {
    e.preventDefault();
    if (!message.trim()) return;
    try {
      const usersData = activeChat?.users?.map((item) => ({_id: item._id, name: item.name}));
      const res = await axios.post('http://localhost:5000/api/v1/message/add', {
        msgtext: message,
        chatId: activeChat._id,
        users: usersData
      }, {withCredentials: true});
      
      if(res) {
        setActiveMessages((prev) => [...prev, res.data?.message]);
      }
    } catch (error) {
      console.log("error :", error)
    }

    setMessage('');
    setTimeout(scrollToBottom, 100);
  };

  const handleStartChat = async(connection) => {
    setSelectedUser(connection);
    try {
      const res = await axios.post('http://localhost:5000/api/v1/chat', {
        userId: connection._id
      }, {withCredentials: true});
      
      if(res) {
        setActiveChat(res.data?.chat);
        setActiveMessages(res.data.chat?.latestMessage);
      }
    } catch (error) {
      console.log("error:", error)
    }
  };

  const handleStartGroupChat = (chat) => {
    setSelectedUser(chat);
    setActiveChat(chat);
    setActiveMessages(chat?.latestMessage);
  };

  const getAllConnections = async() => {
    try {
      const res = await axiosInstance.get("/connections");
      setConnections(res?.data);
    } catch (error) {
      console.log("error:", error);
    }
  };

  const getAllGroups = async() => {
    try {
      const res = await axios.get('http://localhost:5000/api/v1/chat/allChats', {withCredentials: true});
      const groups = res.data?.chats?.filter((item) => item.isGroupChat);
      setChatGroups(groups);
    } catch (error) {
       console.log(error);
    }
  };

  const getOnlineConnections = async() => {
    try {
      const res = await axios.get('http://localhost:5000/api/v1/connections/onlineConnection', {withCredentials: true});
      setOnlineUsers(res.data?.onlineUsers);
    } catch (error) {
      console.log("error :", error);
    }
  };


  useEffect(() => {
    getAllConnections();
    getAllGroups();
    getOnlineConnections();
    socket.on('addedNewMessage', (data) => {
      if (data.message.chat === activeChat._id) {
        setActiveMessages((prev) => [...prev, data?.message]);
      }
    });

      // Listen for online users updates
      socket.on('onlineUsers', (users) => {
        setOnlineUsers(users);
      });
    
    return () => {
      socket.off('addedNewMessage');
      socket.off('onlineUsers');
    }
  }, [activeChat]);

    // Helper function to check if a user is online
    const isUserOnline = (userId) => {
      return onlineUsers.some(user => user.userId === userId);
    };

  return (
    <div className="h-screen max-h-screen bg-gray-50">
      {openNewGroupSelector && (
        <NewGroup connections={connections} setOpenNewGroupSelector={setOpenNewGroupSelector} />
      )}
      <div className="h-full w-full">
        <div className="flex h-full overflow-hidden bg-white">
          {/* Sidebar */}
          <div className={`${showSidebar ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-80 flex-shrink-0 border-r border-gray-200`}>
            <div className="border-b border-gray-200 p-4 flex items-center gap-2">
              <h2 className="text-xl font-semibold text-gray-800">Messages</h2>
              <button 
                onClick={() => setOpenNewGroupSelector(true)} 
                className="text-sm font-semibold bg-blue-100 rounded-2xl px-2 py-1"
              >
                New Group
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              <p className="text-lg font-semibold px-4 py-2">Groups</p>
              {chatGroups?.map((item) => (
                <div
                  key={item._id}
                  onClick={() => handleStartGroupChat(item)}
                  className={`flex items-center gap-3 border-b border-gray-100 p-4 hover:bg-gray-50 cursor-pointer
                    ${selectedUser?._id === item._id ? 'bg-blue-50' : ''}`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                    <User className="h-6 w-6 text-gray-500" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-medium text-gray-900">{item.chatName}</h3>
                    <p className="truncate text-sm text-gray-500">{item.lastMessage}</p>
                  </div>
                </div>
              ))}
              
              <p className="text-lg font-semibold px-4 py-2">Connections</p>
              {connections?.map((connection) => (
                <div
                  key={connection._id}
                  onClick={() => handleStartChat(connection)}
                  className={`flex items-center gap-3 border-b border-gray-100 p-4 hover:bg-gray-50 cursor-pointer
                    ${selectedUser?._id === connection._id ? 'bg-blue-50' : ''}`}
                >
                  <div className="relative">
                    {connection.profilePicture ? (
                      <img
                        src={connection.profilePicture}
                        alt={connection.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                        <User className="h-6 w-6 text-gray-500" />
                      </div>
                    )}
                    {isUserOnline(connection._id) && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h3 className="font-medium text-gray-900">{connection.name}</h3>
                    <p className="truncate text-sm text-gray-500"> {isUserOnline(connection._id) ? 'Online' : 'Offline'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat area */}
          <div className={`${!showSidebar ? 'flex' : 'hidden'} md:flex flex-col flex-1`}>
            {/* Chat header */}
            <div className="flex items-center justify-between border-b border-gray-200 p-4">
              <div className="flex items-center gap-3">
                {/* Mobile back button */}
                <button 
                  onClick={() => setShowSidebar(true)}
                  className="md:hidden p-1 hover:bg-gray-100 rounded-full"
                >
                  <ArrowLeft className="h-6 w-6" />
                </button>
                
                {selectedUser ? (
                  <>
                    {selectedUser.profilePicture ? (
                      <img
                        src={selectedUser.profilePicture}
                        alt={selectedUser.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                        <User className="h-6 w-6 text-gray-500" />
                      </div>
                    )}
                    <div>
                      <h2 className="font-semibold text-gray-900">{selectedUser.name}</h2>
                      <p className="truncate text-sm text-gray-500"> {isUserOnline(selectedUser._id) ? 'Online' : 'Offline'}</p>
                    </div>
                  </>
                ) : (
                  <h2 className="font-semibold text-gray-900">Select a conversation</h2>
                )}
              </div>
              {selectedUser && (
                <button className="rounded p-2 hover:bg-gray-100">
                  <Menu className="h-6 w-6 text-gray-500" />
                </button>
              )}
            </div>

            {/* Messages */}
            <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4">
              {selectedUser ? (
                <>
                  {activeMessages?.map((msg) => (
                    <div
                      key={msg._id}
                      className={`mb-4 flex ${msg.sender === authUser._id ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] md:max-w-[70%] rounded-lg px-4 py-2 ${
                          msg.sender === authUser._id
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p>{msg.content}</p>
                        <span className="mt-1 block text-xs opacity-70">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-gray-500">
                  Select a conversation to start messaging
                </div>
              )}
            </div>

            {/* Message input */}
            {selectedUser && (
              <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex items-center justify-center rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;