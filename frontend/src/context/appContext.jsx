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
  // New: full chat history as array of {role, parts}
  const [chatHistory, setChatHistory] = useState([]);

  const delayParams = (index, nextWord) => {
    setTimeout(function() {
      setResultData((prev) => prev + nextWord);
    }, 10 * index);
  };


  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResults(true);
    let response;
    let userPrompt = prompt !== undefined ? prompt : input;

    // Update chat history with user message
    const newHistory = [
      ...chatHistory,
      { role: 'user', parts: [{ text: userPrompt }] }
    ];
    setChatHistory(newHistory);
    setRecentPrompt(userPrompt);
    if (prompt === undefined) setPrevPrompts(prev => [...prev, input]);

    // Call runChat with full history
    response = await runChat(userPrompt, newHistory);

    // After getting response, add to history
    setChatHistory(h => ([
      ...h,
      { role: 'model', parts: [{ text: response }] }
    ]));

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
      for (let i = 0; i < newResponseArray.length; i++) {
        const nextWord = newResponseArray[i];
        delayParams(i, nextWord + "");
      }
    } catch (error) {
      console.error("Error while running chat:", error);
      // Handle error appropriately
    } finally {
      setLoading(false);
      setInput("");
      setChatHistory(h => [...h]);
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
    chatHistory,
    setChatHistory
  };


  return (
    <appContext.Provider value={contextValue}>{props.children}</appContext.Provider>
  );
};

export default ContextProvider;