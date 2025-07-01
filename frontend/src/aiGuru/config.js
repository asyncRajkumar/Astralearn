import {
    GoogleGenerativeAI,
    HarmBlockThreshold,
    HarmCategory,
} from '@google/generative-ai';

const MODEL_NAME = 'gemini-2.0-flash';
const API_KEY = import.meta.env.VITE_GEMINI_KEY;

async function runChat(prompt, systemInstruction, history = []) {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const generationConfig = {
        temperature: 0.9,
        topK: 1,
        topP: 1,
        maxOutputTokens: 2048,
    };

    const safetySettings = [
        {
            category: HarmCategory.HARM_CATEGORY_HARASSMENT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
        {
            category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
            threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        },
    ];

    // Format history for the API
    const formattedHistory = history
        .filter(msg => msg.type === 'user' || msg.type === 'ai')
        .map(msg => ({
            role: msg.type === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
        }));

    const chat = model.startChat({
        generationConfig,
        safetySettings,
        history: formattedHistory,
        systemInstruction: {
            role: "model",
            parts: [{ text: systemInstruction.text }]
        }
    });

    const result = await chat.sendMessage(prompt);
    return result.response.text();
}

export default runChat;