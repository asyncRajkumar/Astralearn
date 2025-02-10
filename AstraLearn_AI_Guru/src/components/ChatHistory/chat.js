import { useState, useEffect } from "react";
import axios from "axios";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/chats/${userId}`).then(res => setMessages(res.data));
  }, [userId]);

  return (
    <div>
      <h2>Chat History</h2>
      {messages.map((chat, index) => (
        <div key={index}>
          {chat.messages.map((msg, i) => (
            <p key={i}><strong>{msg.role}: </strong>{msg.content}</p>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Chat;
