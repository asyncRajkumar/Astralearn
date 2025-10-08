import { ChevronLeft, Search, Settings, Plus } from "lucide-react";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../../lib/axios";
import { appContext } from '../../context/appContext';
import "./sidebar.css";

const SESSIONS_KEY = 'aiguru_chat_sessions';

function loadSessions() {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveSessions(sessions) {
  localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
}

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const { conversationHistory, setConversationHistory } = useContext(appContext);
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);

  const { data: remoteSessions = [] } = useQuery({
    queryKey: ["chatSessions"],
    queryFn: async () => {
      const res = await axiosInstance.get("/guru");
      return res.data;
    }
  });

  useEffect(() => {
    const localSessions = loadSessions();
    const allSessions = [...localSessions, ...remoteSessions];
    setSessions(allSessions);

    if (allSessions.length > 0) {
      setActiveSession(allSessions[0].id || allSessions[0]._id);
      const defaultSession = allSessions[0];

      if (defaultSession.history) {
        setConversationHistory(defaultSession.history || []);
      } else if (defaultSession.conversations) {
        const history = defaultSession.conversations.flatMap(c => c.history || []).map(msg => ({
          type: msg.type === "User" ? "User" : "Ai Guru",
          content: msg.content,
          timestamp: msg.timestamp
        }));
        setConversationHistory(history);
      }
    }
  }, [remoteSessions]);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  useEffect(() => {
    if (activeSession !== null && sessions.length > 0) {
      const updated = sessions.map(s =>
        (s.id || s._id) === activeSession
          ? { ...s, history: conversationHistory }
          : s
      );
      setSessions(updated);
    }
  }, [conversationHistory]);

  const handleNavigation = (path) => navigate(path);

  const handleNewChat = () => {
    const prompt = (window.__AIGURU_PENDING_PROMPT || '').trim();
    window.__AIGURU_PENDING_PROMPT = undefined;

    const newSession = {
      id: Date.now(),
      title: prompt ? prompt.slice(0, 40) : 'New Chat',
      history: []
    };

    setSessions([newSession, ...sessions]);
    setActiveSession(newSession.id);
    setConversationHistory([]);
  };

const handleSessionClick = async (session) => {
  try {
    // For local session (not from backend)
    if (session.id) {
      setActiveSession(session.id);
      setConversationHistory(session.history || []);
      return;
    }

    const sessionId = session._id;
    setActiveSession(sessionId);

    // Fetch session data from backend
    const response = await axiosInstance.get(`/guru/${sessionId}`);

    const { title, conversations = [] } = response.data;

    // Flatten the messages
    const history = conversations.flatMap(convo => convo.history || []);

    const formattedHistory = history.map(msg => ({
      type: msg.type === "User" ? "user" : "ai",
      content: msg.content,
      timestamp: msg.timestamp
    }));

    // Set history in context
    setConversationHistory(formattedHistory);

    // Sync backend session title with frontend state
    const sessionWithTitle = {
      ...session,
      title: title || 'Untitled Chat',
      history: formattedHistory,
      conversations: conversations
    };

    const updatedSessions = sessions.map(s =>
      (s._id || s.id) === (session._id || session.id)
        ? sessionWithTitle
        : s
    );

    setSessions(updatedSessions);

  } catch (err) {
    console.error("Error loading session:", err);
  }
};


  const getSessionTitle = (session) => {
    if (session.conversations) {
      return session.conversations?.[0]?.title || 'Untitled Chat';
    }
    const firstUserMsg = session.history?.find(m => m.type === 'User');
    return firstUserMsg?.content
      ? firstUserMsg.content.slice(0, 26) + (firstUserMsg.content.length > 26 ? '...' : '')
      : session.title || 'New Chat';
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        {isOpen && (
          <h1 onClick={() => handleNavigation('/')} className="logo cursor-pointer">
            AstraLearn
          </h1>
        )}
        <button onClick={() => setIsOpen(!isOpen)} className="toggle-btn">
          <ChevronLeft className={`toggle-icon ${isOpen ? "" : "rotated"}`} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <button className="sidebar-item" onClick={() => handleNavigation("/aiguru")}>
          <Search />
          {isOpen && <span>Search</span>}
        </button>
        <button className="sidebar-item" onClick={() => handleNavigation("/aiguru/settings")}>
          <Settings />
          {isOpen && <span>Settings</span>}
        </button>
      </nav>

      {isOpen && (
        <div className="recent-chats">
          <button className="new-chat-btn" onClick={handleNewChat}>
            <Plus size={18} />
            {isOpen && "New Chat"}
          </button>

          <div className="session-list">
            {sessions.map((session) => (
              <div
                key={session.id || session._id}
                className={`session-item ${activeSession === (session.id || session._id) ? 'active' : ''}`}
                onClick={() => handleSessionClick(session)}
              >
                {getSessionTitle(session)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
