import { createContext, useState } from 'react';
import runChat from '../aiGuru/config';

export const appContext = createContext();

const ContextProvider = (props) => {
    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");
    const [conversationHistory, setConversationHistory] = useState([]);

    const onSent = async (prompt, systemInstruction) => {
        setRecentPrompt(prompt);
        setLoading(true);
        
        try {
            const response = await runChat(prompt, systemInstruction, conversationHistory);
            
            const newEntry = {
                type: "ai",
                content: response,
                timestamp: new Date().toLocaleTimeString()
            };
            
            setConversationHistory(prev => [
                ...prev,
                { type: "user", content: prompt, timestamp: new Date().toLocaleTimeString() },
                newEntry
            ]);
            
            setResultData(response);
        } catch (error) {
            console.error("Error:", error);
            setConversationHistory(prev => [
                ...prev,
                { 
                    type: "error", 
                    content: "Sorry, there was an error processing your request.",
                    timestamp: new Date().toLocaleTimeString()
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const contextValue = {
        input,
        setInput,
        recentPrompt,
        loading,
        resultData,
        onSent,
        conversationHistory,
        setConversationHistory
    };

    return (
        <appContext.Provider value={contextValue}>
            {props.children}
        </appContext.Provider>
    );
};

export default ContextProvider;