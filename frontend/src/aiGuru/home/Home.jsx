// import { useQuery } from '@tanstack/react-query';
// import { useContext, useEffect, useRef, useState } from 'react';
// import { FaMoon, FaSun } from 'react-icons/fa';
// import { useNavigate } from 'react-router-dom';
// import { assets } from "../../assets/assets";
// import { appContext } from '../../context/appContext';
// import './home.css';

// function Home() {
// 	const {
// 		onSent,
// 		recentPrompt,
// 		showResults,
// 		loading,
// 		resultData,
// 		setInput,
// 		input,
// 	} = useContext(appContext);

// 	const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
// 	const [selectedImage, setSelectedImage] = useState(null);
// 	const { data: authUser } = useQuery({ queryKey: ["authUser"] });

// 	const navigate = useNavigate();
// 	const recognitionRef = useRef(null);

// 	useEffect(() => {
// 		document.body.setAttribute('data-theme', theme);
// 		localStorage.setItem('theme', theme);
// 	}, [theme]);

// 	useEffect(() => {
// 		// Initialize Speech Recognition
// 		const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
// 		if (SpeechRecognition) {
// 			const recognition = new SpeechRecognition();
// 			recognition.continuous = false;
// 			recognition.lang = 'en-US';
// 			recognition.interimResults = false;

// 			recognition.onresult = (event) => {
// 				const transcript = event.results[0][0].transcript;
// 				setInput(transcript);
// 			};

// 			recognition.onerror = (event) => {
// 				console.error("Speech recognition error", event.error);
// 			};

// 			recognitionRef.current = recognition;
// 		}
// 	}, [setInput]);

// 	const toggleTheme = () => {
// 		setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
// 	};

// 	const handleImageUpload = (event) => {
// 		const file = event.target.files[0];
// 		if (file) {
// 			setSelectedImage(URL.createObjectURL(file));
// 		}
// 	};

// 	const gotoProfile = () => {
// 		navigate(`/profile/${authUser.username}`);
// 	};

// 	const startListening = () => {
// 		if (recognitionRef.current) {
// 			recognitionRef.current.start();
// 		} else {
// 			alert("Speech Recognition not supported in this browser.");
// 		}
// 	};

// 	return (
// 		<div className={`main ${theme}`}>
// 			<div className='nav'>
// 				<p>AI Guru</p>
// 				<img onClick={gotoProfile} src={authUser?.profilePicture} alt='' className='cursor-pointer' />
// 			</div>
// 			<div className='main-container'>
// 				{!showResults ? (
// 					<>
// 						<div className='greet'>
// 							<p>
// 								<span>Hello, {authUser?.name}.</span>
// 							</p>
// 							<p>How Can I Help You Today?</p>
// 						</div>
// 					</>
// 				) : (
// 					<div className='result'>
// 						<div className='result-title'>
// 							<img src={assets.user_icon} alt='' />
// 							<p>{recentPrompt}</p>
// 						</div>
// 						<div className='result-data'>
// 							<img src={assets.gemini_icon} alt='' />
// 							{loading ? (
// 								<div className='loader'>
// 									<hr />
// 									<hr />
// 									<hr />
// 								</div>
// 							) : (
// 								<p dangerouslySetInnerHTML={{ __html: resultData }}></p>
// 							)}
// 						</div>
// 					</div>
// 				)}

// 				<div className='main-bottom'>
// 					<div className='search-box'>
// 						<input
// 							onChange={(e) => setInput(e.target.value)}
// 							value={input}
// 							type='text'
// 							placeholder='Enter the Prompt Here'
// 						/>
// 						<div>
// 							<label htmlFor='upload-image'>
// 								<img src={assets.gallery_icon} alt='' style={{ cursor: 'pointer' }} />
// 							</label>
// 							<input
// 								id='upload-image'
// 								type='file'
// 								accept='image/*'
// 								style={{ display: 'none' }}
// 								onChange={handleImageUpload}
// 							/>
// 							<img
// 								src={assets.mic_icon}
// 								alt='mic'
// 								style={{ cursor: 'pointer' }}
// 								onClick={startListening}
// 								title="Click to speak"
// 							/>
// 							{input ? (
// 								<img
// 									src={assets.send_icon}
// 									alt='send'
// 									onClick={() => onSent()}
// 								/>
// 							) : null}
// 						</div>
// 						<button className='theme-toggle' onClick={toggleTheme}>
// 							{theme === 'light' ? <FaMoon color='white' /> : <FaSun color='white' />}
// 						</button>
// 					</div>
// 					{selectedImage && (
// 						<div className='image-preview'>
// 							<p>Preview:</p>
// 							<img src={selectedImage} alt='Uploaded Preview' />
// 						</div>
// 					)}
// 					<div className='bottom-info'>
// 						<p>
// 							AI Guru may display inaccurate info, including about people, so
// 							double-check its responses. Your privacy & AstraLearn
// 						</p>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

// export default Home;

import { useQuery } from '@tanstack/react-query';
import { useContext, useEffect, useRef, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { assets } from "../../assets/assets";
import { appContext } from '../../context/appContext';
import './home.css';
import MarkdownRenderer from './MarkdownRenderer';


function Home() {
    const {
        onSent,
        recentPrompt,
        showResults,
        loading,
        resultData,
        setInput,
        input,
    } = useContext(appContext);

    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [selectedImage, setSelectedImage] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [inputMethod, setInputMethod] = useState('text');
    const [voiceInputPending, setVoiceInputPending] = useState(false);
    const { data: authUser } = useQuery({ queryKey: ["authUser"] });

    const navigate = useNavigate();
    const recognitionRef = useRef(null);
    const synthRef = useRef(window.speechSynthesis);
    const utteranceRef = useRef(null);
    const isSpeakingRef = useRef(false);
    const lastInputMethodRef = useRef('text');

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
        if (voiceInputPending && input) {
            lastInputMethodRef.current = 'voice';
            onSent();
            setVoiceInputPending(false);
        }
    }, [input, voiceInputPending, onSent]);

    useEffect(() => {
        if (!loading && resultData && lastInputMethodRef.current === 'voice' && !isSpeakingRef.current) {
            const handleSpeech = () => {
                if (synthRef.current.speaking) {
                    synthRef.current.cancel();
                }

                const cleanText = resultData.replace(/<[^>]+>/g, '');
                utteranceRef.current = new SpeechSynthesisUtterance(cleanText);
                utteranceRef.current.lang = 'en-US';

                utteranceRef.current.onend = () => {
                    isSpeakingRef.current = false;
                    utteranceRef.current = null;
                };

                utteranceRef.current.onerror = () => {
                    isSpeakingRef.current = false;
                    utteranceRef.current = null;
                };

                isSpeakingRef.current = true;
                synthRef.current.speak(utteranceRef.current);
            };

            const speakTimeout = setTimeout(handleSpeech, 300);

            return () => {
                clearTimeout(speakTimeout);
                if (synthRef.current.speaking) {
                    synthRef.current.cancel();
                }
            };
        }
    }, [resultData, loading]);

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
        if (inputMethod === 'text') {
            handleTextSubmit();
        } else {
            onSent();
        }
        setSelectedImage(null);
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

            if (synthRef.current.paused) {
                synthRef.current.resume();
            }
        } else {
            alert("Speech Recognition not supported in this browser.");
        }
    };

    const handleTextSubmit = () => {
        setInputMethod('text');
        lastInputMethodRef.current = 'text';
        onSent();
    };


    // // Function to remove HTML tags
    // const removeHtmlTags = (text) => {
    //     return text.replace(/<[^>]*>/g, '');  // This regex removes HTML tags
    //   };


    return (
        <div className={`main ${theme}`}>
            <div className='nav'>
                <p>AI Guru</p>
                <img onClick={gotoProfile} src={authUser?.profilePicture} alt='' className='cursor-pointer' />
            </div>
            <div className='main-container'>
                {!showResults ? (
                    <>
                        <div className='greet'>
                            <p>
                                <span>Hello, {authUser?.name}.</span>
                            </p>
                            <p>How Can I Help You Today?</p>
                        </div>
                    </>
                ) : (
                    <div className='result'>
                        <div className='result-title'>
                            <img src={assets.user_icon} alt='' />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className='result-data'>
                            <img src={assets.gemini_icon} alt='' />
                            {loading ? (
                                <div className='loader'>
                                    <hr />
                                    <hr />
                                    <hr />
                                </div>
                            ) : (

                                // <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                                // <p style={{ whiteSpace: "pre-wrap" }}>{htmlToReact(resultData)}</p>
                                <div className='result-content'>
                                    {selectedImage && (
                                        <div className='image-bubble'>
                                            <img src={selectedImage} alt='Uploaded Preview' />
                                        </div>
                                    )}
                                    <MarkdownRenderer content={resultData} />
                                </div>

                            )}
                            {/* {console.log(resultData)} */}
                        </div>
                    </div>
                )}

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
                            placeholder="Enter the Prompt Here"
                            onKeyPress={handleKeyPress}
                        />

                        <div>
                            <label htmlFor="upload-image">
                                <img
                                    src={assets.gallery_icon}
                                    alt="Upload image"
                                    style={{ cursor: 'pointer' }}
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
                                style={{ cursor: 'pointer' }}
                                onClick={startListening}
                                title="Click to speak"
                                className={isListening ? 'mic-listening' : ''}
                            />

                            {input && (
                                <img
                                    src={assets.send_icon}
                                    alt="Send"
                                    onClick={handleTextSubmit}
                                />
                            )}
                        </div>

                        <button className="theme-toggle" onClick={toggleTheme}>
                            {theme === 'light' ? <FaMoon color="white" /> : <FaSun color="white" />}
                        </button>
                    </div>

                    {isListening && (
                        <p className="listening-text">Listening...</p>
                    )}

                    <div className="bottom-info">
                        <p>
                            AI Guru may display inaccurate info, including about people, so
                            double-check its responses. Your privacy & AstraLearn
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;