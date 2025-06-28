import { ChevronLeft, Search, Settings, Plus } from "lucide-react";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { appContext } from '../../context/appContext';
import "./sidebar.css";

// Helper for localStorage persistence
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
  const { chatHistory, setChatHistory } = useContext(appContext);
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);

  // Load sessions from localStorage on mount
  useEffect(() => {
    const loaded = loadSessions();
    setSessions(loaded);
    if (loaded.length > 0) {
      setActiveSession(0);
      setChatHistory(loaded[0].history || []);
    }
  }, []);

  // Save sessions to localStorage when sessions change
  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  // Save current chatHistory to sessions on change
  useEffect(() => {
    if (activeSession !== null && sessions[activeSession]) {
      const updated = sessions.map((s, idx) => idx === activeSession ? { ...s, history: chatHistory } : s);
      setSessions(updated);
    }
  }, [chatHistory]);

  // Start new chat session
  const handleNewChat = () => {
    // Use window.__AIGURU_PENDING_PROMPT if available
    let prompt = (window.__AIGURU_PENDING_PROMPT || '').trim();
    window.__AIGURU_PENDING_PROMPT = undefined;
    let sessionTitle = prompt ? prompt.slice(0, 40) : 'New Chat';
    const newSession = {
      id: Date.now(),
      title: sessionTitle,
      history: []
    };
    setSessions([newSession, ...sessions]);
    setActiveSession(0);
    setChatHistory([]);
  };


  console.log("Chat history added");
  // Listen for new chat event from Home
  useEffect(() => {
    const listener = () => handleNewChat();
    window.addEventListener('aiguru-new-chat', listener);
    return () => window.removeEventListener('aiguru-new-chat', listener);
  }, [sessions]);

  // Click to load a session
  const handleSessionClick = (idx) => {
    setActiveSession(idx);
    setChatHistory(sessions[idx].history || []);
  };

  // Get session title (first user message or fallback)
  const getSessionTitle = (session) => {
    const firstUserMsg = session.history?.find(m => m.role === 'user');
    return firstUserMsg && firstUserMsg.parts && firstUserMsg.parts[0]?.text
      ? firstUserMsg.parts[0].text.slice(0, 26) + (firstUserMsg.parts[0].text.length > 26 ? '...' : '')
      : session.title || 'New Chat';
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        {isOpen && <h1 onClick={()=>handleNavigation('/')} className="logo cursor-pointer">AstraLearn</h1>}
        <button onClick={() => setIsOpen(!isOpen)} className="toggle-btn">
          <ChevronLeft className={`toggle-icon ${isOpen ? "" : "rotated"}`} />
        </button>
      </div>
      <nav className="sidebar-nav">
        <SidebarItem icon={<Search />} text="Search" isOpen={isOpen} handleClick={() => handleNavigation("/aiguru")} />
        <SidebarItem icon={<Settings />} text="Settings" isOpen={isOpen} handleClick={() => handleNavigation("/aiguru/settings")} />
      </nav>
      {/* ChatGPT-style Sessions */}
      {isOpen && (
        <div className="recent-chats">
          <button className="chatgpt-new-chat-btn" onClick={handleNewChat} style={{ width: '100%', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8, background: '#374151', color: 'white', border: 'none', borderRadius: 6, padding: '8px 12px', cursor: 'pointer', fontWeight: 600 }}>
            <Plus size={18} /> New Chat
          </button>
          <div className="chatgpt-session-list" style={{ maxHeight: 280, overflowY: 'auto' }}>
            {sessions.map((session, idx) => (
              <div
                key={session.id}
                className={`chatgpt-session-item${activeSession === idx ? ' active' : ''}`}
                style={{ padding: '8px 10px', borderRadius: 6, marginBottom: 4, background: activeSession === idx ? '#4b5563' : 'transparent', cursor: 'pointer', color: 'white', fontWeight: 500 }}
                onClick={() => handleSessionClick(idx)}
              >
                {session.title}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const SidebarItem = ({ icon, text, isOpen, handleClick }) => {
  return (
    <button className="sidebar-item" onClick={handleClick} style={{ all: "unset", cursor: "pointer", width: "100%", display: "flex", alignItems: "center", gap: "10px", padding: "10px" }}>
      {icon}
      {isOpen && <span>{text}</span>}
    </button>
  );
};

export default Sidebar;
