import { createContext, useState } from 'react';
import runChat from '../aiGuru/config';

export const appContext = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [conversationHistory, setConversationHistory] = useState([]);

  // Language detection function
  const detectLanguage = (text) => {
    const cleanText = text.trim();
    if (/[\u0900-\u097F]/.test(cleanText)) return 'HINDI';
    if (/[\u0C00-\u0C7F]/.test(cleanText)) return 'TELUGU';
    return 'ENGLISH';
  };

  const delayParams = (index, nextWord) => {
    setTimeout(function() {
      setResultData((prev) => prev + nextWord);
    }, 10 * index);
  };

  const onSent = async (prompt, systemInstruction, callback) => {
    setResultData("");
    setLoading(true);
    setShowResults(true);
    
    let userPrompt;
    let response;
    
    if (prompt !== undefined) {
      userPrompt = prompt;
      response = await runChat(prompt, systemInstruction);
      setRecentPrompt(prompt);
    } else {
      userPrompt = input;
      setPrevPrompts(prev => [...prev, input]);
      setRecentPrompt(input);
      const detectedLanguage = detectLanguage(input);
      const systemInstruction = {
        text: `You are AstraLearn's AI Guru. Strict rules:
1. Respond in ${detectedLanguage} matching the user's input style
2. Never mix any languages unless user did first
3. If user input is in Hinglish, respond in Hinglish
4. For unclear inputs, ask for clarification in ${detectedLanguage}
5. Bold key terms must with proper numbering and bullet points
6. Strictly follow: If there are any 'Example', code then must add html <br> tag before that to start from new line
7. Strictly follow: Do not add unnecessary html <br> tags in middle of any sentence
8. Numbering must always be outside of html tags`
      };
      response = await runChat(input, systemInstruction);
    }

    try {
      let responseArray = response.split("**");
      let newResponse = "";
      for (let i = 0; i < responseArray.length; i++) {
        if (i === 0 || i % 2 !== 1) {
          newResponse += responseArray[i];
        } else {
          newResponse += "<b>" + responseArray[i] + "</b>";
        }
      }
      let newResponse2 = newResponse.split("*").join("<br/>");
      let newResponseArray = newResponse2.split("");

      // Store the complete response for history
      const fullResponse = newResponse2;
      
      for (let i = 0; i < newResponseArray.length; i++) {
        const nextWord = newResponseArray[i];
        delayParams(i, nextWord + "");
      }

      // Add to conversation history after typing animation completes
      setTimeout(() => {
        const detectedLanguage = detectLanguage(userPrompt);
        setConversationHistory(prev => [
          ...prev,
          { 
            prompt: userPrompt, 
            response: fullResponse,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            language: detectedLanguage
          }
        ]);
        
        if (callback) callback(fullResponse);
      }, newResponseArray.length * 10 + 100); // Wait for typing animation to finish
      
    } catch (error) {
      console.error("Error while running chat:", error);
      // Add error to history
      const detectedLanguage = detectLanguage(userPrompt);
      setConversationHistory(prev => [
        ...prev,
        { 
          prompt: userPrompt, 
          response: "Sorry, there was an error processing your request.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          language: detectedLanguage
        }
      ]);
    } finally {
      setLoading(false);
      setInput("");
    }
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResults,
    loading,
    resultData,
    input,
    setInput,
    conversationHistory,
    setConversationHistory
  };

  return (
    <appContext.Provider value={contextValue}>{props.children}</appContext.Provider>
  );
};

export default ContextProvider;