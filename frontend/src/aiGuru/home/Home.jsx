import { useQuery } from '@tanstack/react-query';
import { useContext, useEffect, useRef, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { assets } from "../../assets/assets.js";
import { appContext } from '../../context/appContext';
import './home.css';
import MarkdownRenderer from './MarkdownRenderer';

function Home() {
    const {
        input,
        setInput,
        recentPrompt,
        loading,
        resultData,
        onSent,
    } = useContext(appContext);

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [selectedImage, setSelectedImage] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [inputMethod, setInputMethod] = useState('text');
    const [voiceInputPending, setVoiceInputPending] = useState(false);
    const [conversation, setConversation] = useState([]);
    const { data: authUser } = useQuery({ queryKey: ["authUser"] });

    const navigate = useNavigate();
    const recognitionRef = useRef(null);
    const synthRef = useRef(window.speechSynthesis);
    const utteranceRef = useRef(null);
    const isSpeakingRef = useRef(false);
    const lastInputMethodRef = useRef('text');
    const chatContainerRef = useRef(null);

    useEffect(() => {
        document.body.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        return () => {
            if (synthRef.current) {
                synthRef.current.cancel();
            }
        };
    }, []);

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
                setVoiceInputPending(true);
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
    }, [conversation, loading]);

    useEffect(() => {
        if (voiceInputPending && input) {
            lastInputMethodRef.current = 'voice';
            handleSubmit();
            setVoiceInputPending(false);
        }
    }, [input, voiceInputPending]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedImage(URL.createObjectURL(file));
        }
    };

    const removeImage = () => {
        setSelectedImage(null);
    };

    const handleSubmit = () => {
        if (!input.trim()) return;

        const currentPrompt = input;
        setInput('');
        
        // Add user message to conversation
        const userMessage = {
            type: "user",
            content: currentPrompt,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setConversation(prev => [...prev, userMessage]);

        onSent(currentPrompt, (response) => {
            // Add AI response to conversation
            const aiMessage = {
                type: "ai",
                content: response || resultData,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setConversation(prev => [...prev, aiMessage]);
        });
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && input) {
            handleSubmit();
        }
    };

    const gotoProfile = () => {
        navigate(`/profile/${authUser.username}`);
    };

    const startListening = () => {
        if (recognitionRef.current) {
            setInputMethod('voice');
            lastInputMethodRef.current = 'voice';
            setIsListening(true);
            recognitionRef.current.start();
        } else {
            alert("Speech Recognition not supported in this browser.");
        }
    };

    return (
        <div className={`main ${theme}`}>
            <div className='nav'>
                <p>AI Guru</p>
                <img 
                    onClick={gotoProfile} 
                    src={authUser?.profilePicture || assets.user_icon} 
                    alt='Profile' 
                    className='profile-pic' 
                />
            </div>
            
            <div className='main-container'>
                <div ref={chatContainerRef} className="chat-history">
                    {conversation.length === 0 ? (
                        <div className='greet'>
                            <p><span>Hello, {authUser?.name}.</span></p>
                            <p>How Can I Help You Today?</p>
                        </div>
                    ) : (
                        conversation.map((msg, index) => (
                            <div key={index} className={`chat-message ${msg.type}`}>
                                <div className='message-content'>
                                    <img 
                                        src={msg.type === 'user' ? assets.user_icon : assets.gemini_icon} 
                                        alt={msg.type === 'user' ? 'User' : 'AI'} 
                                    />
                                    <div className='message-text'>
                                        {msg.type === 'user' ? (
                                            <p>{msg.content}</p>
                                        ) : (
                                            <div className="ai-response">
                                                <MarkdownRenderer content={msg.content} />
                                            </div>
                                        )}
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
                                    <div className='loader'>
                                        <hr />
                                        <hr />
                                        <hr />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="main-bottom">
                    {selectedImage && (
                        <div className="inline-image-preview">
                            <img
                                src={selectedImage}
                                alt="Uploaded Preview"
                                className="preview-thumbnail"
                            />
                            <button
                                className="remove-image-btn"
                                onClick={removeImage}
                            >
                                ×
                            </button>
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
                                <img
                                    src={assets.gallery_icon}
                                    alt="Upload image"
                                    className="icon"
                                />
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
                                title="Click to speak"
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

                    {isListening && (
                        <p className="listening-text">Listening...</p>
                    )}

                    <div className="bottom-info">
                        <p>
                            AI Guru may display inaccurate info, including about people, so
                            double-check its responses. Your privacy is important to us.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;