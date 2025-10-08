import { useQuery } from '@tanstack/react-query';
import { useContext, useEffect, useRef, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { assets } from "../../assets/assets";
import { appContext } from '../../context/appContext';
import MarkdownRenderer from './MarkdownRenderer';
import './home.css';
import { axiosInstance } from "../../lib/axios";

function Home() {
    const {
        input,
        setInput,
        loading,
        onSent,
        conversationHistory,
        recentPrompt,
        resultData
    } = useContext(appContext);

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [selectedImage, setSelectedImage] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [sessionCreated, setSessionCreated] = useState(false);
    const [sessionId, setSessionId] = useState(null);

    const { data: authUser } = useQuery({ queryKey: ["authUser"] });
    const navigate = useNavigate();
    const recognitionRef = useRef(null);
    const chatContainerRef = useRef(null);

    // const { data: chatSessions } = useQuery({
    //     queryKey: ["chatSessions"],
    //     queryFn: async () => {
    //         const res = await axiosInstance.get("/guru");
    //         return res.data;
    //     }
    // });

    const createChatSession = async (title, messages) => {
        try {
            const formattedMessages = messages.map(msg => ({
                type: msg.type === 'user' ? 'User' : 'AI Guru',
                content: msg.content
            }));

            const res = await axiosInstance.post("/guru", {
                title,
                message: formattedMessages[1].content
            });

            setSessionId(res.data._id);
            setSessionCreated(true);
            console.log("Session created:", res.data);
        } catch (error) {
            console.error("Error creating session:", error);
        }
    };

const addMessageToSession = async (title, sessionId, messageObj) => {
    if (!messageObj?.content?.trim()) {
        console.warn("Skipping message with empty content");
        return;
    }

    try {
        const res = await axiosInstance.post(`/guru/${sessionId}/conversation`, {
            title,
            messages: [
                {
                    type: messageObj.type || 'AI Guru',
                    content: messageObj.content.trim(),
                    timestamp: messageObj.timestamp && !isNaN(new Date(messageObj.timestamp))
                        ? new Date(messageObj.timestamp).toISOString()
                        : new Date().toISOString()
                }
            ]
        });

        console.log("Message added to session:", res.data);
    } catch (error) {
        console.error("Error adding to session:", error.message);
    }
};


    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = 'en-US';
            recognition.interimResults = false;

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
            };

            recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            };

            recognition.onend = () => {
                setIsListening(false);
            };

            recognitionRef.current = recognition;
        }
    }, [setInput]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [conversationHistory, loading]);

    useEffect(() => {
        const lastMsg = conversationHistory[conversationHistory.length - 1];

        if (
            !sessionCreated &&
            conversationHistory.length >= 2 &&
            conversationHistory[0].type === 'user' &&
            conversationHistory[1].type === 'ai'
        ) {
            const userMsg = conversationHistory[0];
            const aiMsg = conversationHistory[1];
            const title = userMsg.content.length > 30 ? userMsg.content.slice(0, 30) + '...' : userMsg.content;
            createChatSession(title, [userMsg, aiMsg]);
        }

        if (
            sessionCreated &&
            sessionId &&
            lastMsg?.type === 'ai' &&
            conversationHistory.length > 2
        ) {
            let title = "Chal hat";
            addMessageToSession(title, sessionId, lastMsg);
        }
    }, [conversationHistory]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedImage(URL.createObjectURL(file));
        }
    };

    const removeImage = () => setSelectedImage(null);

    const handleSubmit = () => {
        if (!input.trim()) return;
        const currentPrompt = input;
        setInput('');
        const lang = detectLanguage(currentPrompt);
        onSent(currentPrompt, { text: `Respond in ${lang} with proper formatting` });
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSubmit();
    };

    const startListening = () => {
        if (recognitionRef.current) {
            setIsListening(true);
            recognitionRef.current.start();
        }
    };

    const detectLanguage = (text) => {
        const t = text.trim();
        if (/[\u0900-\u097F]/.test(t)) return 'HINDI';
        if (/[\u0C00-\u0C7F]/.test(t)) return 'TELUGU';
        return 'ENGLISH';
    };

    return (
        <div className={`main ${theme}`}>
            <div className='nav'>
                <p>AI Guru</p>
                <img src={authUser?.profilePicture} alt='' className='profile-pic' />
            </div>

            <div className='main-container'>
                <div ref={chatContainerRef} className="chat-history">
                    {conversationHistory.length === 0 ? (
                        <div className='greet'>
                            <p><span>Hello, {authUser?.name}.</span></p>
                            <p>How Can I Help You Today?</p>
                        </div>
                    ) : (
                        conversationHistory.map((msg, index) => (
                            <div key={index} className={`chat-message ${msg.type}`}>
                                <div className='message-content'>
                                    <img
                                        src={msg.type === 'user' ? assets.user_icon : assets.gemini_icon}
                                        alt={msg.type}
                                    />
                                   { console.log(msg.title)}
                                     
                                    <div className='message-text'>
                                        {msg.type === 'user'
                                            ? <p>{msg.content || msg.title}</p>
                                            : <MarkdownRenderer content={msg.content} />}
                                        <div className="timestamp">{msg.timestamp}</div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                    {loading && (
                        <div className='chat-message ai'>
                            <div className='message-content'>
                                <img src={assets.gemini_icon} alt='AI' />
                                <div className='message-text'>
                                    <div className='loader'><hr /><hr /><hr /></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="main-bottom">
                    {selectedImage && (
                        <div className="inline-image-preview">
                            <img src={selectedImage} alt="Preview" className="preview-thumbnail" />
                            <button className="remove-image-btn" onClick={removeImage}>×</button>
                        </div>
                    )}

                    <div className="search-box">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder="Enter your prompt here..."
                            onKeyPress={handleKeyPress}
                        />
                        <div>
                            <label htmlFor="upload-image">
                                <img src={assets.gallery_icon} alt="Upload" className="icon" />
                            </label>
                            <input
                                id="upload-image"
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleImageUpload}
                            />
                            <img
                                src={assets.mic_icon}
                                alt="Microphone"
                                className={`icon ${isListening ? 'mic-listening' : ''}`}
                                onClick={startListening}
                            />
                            {input && (
                                <img
                                    src={assets.send_icon}
                                    alt="Send"
                                    className="icon"
                                    onClick={handleSubmit}
                                />
                            )}
                        </div>
                    </div>

                    <button className="theme-toggle" onClick={toggleTheme}>
                        {theme === 'light' ? <FaMoon color="white" /> : <FaSun color="white" />}
                    </button>

                    {isListening && <p className="listening-text">Listening...</p>}

                    <div className="bottom-info">
                        <p>AI Guru may display inaccurate info, including about people, so double-check its responses.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
