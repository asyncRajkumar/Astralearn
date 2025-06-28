import {
    GoogleGenerativeAI,
    HarmBlockThreshold,
    HarmCategory,
} from '@google/generative-ai';

const MODEL_NAME = 'gemini-2.0-flash';
const API_KEY = import.meta.env.VITE_GEMINI_KEY;

// Enhanced language detection function
const detectLanguage = (text) => {
    const cleanText = text.trim();
    if (/[\u0900-\u097F]/.test(cleanText)) return 'HINDI';
    if (/[\u0C00-\u0C7F]/.test(cleanText)) return 'TELUGU';
    if (/[\u0980-\u09FF]/.test(cleanText)) return 'BENGALI';
    return 'ENGLISH';
};

// Helper function to detect Hinglish (Hindi-English mix)
const isHinglish = (text) => {
    const hindiChars = /[\u0900-\u097F]/;
    const englishChars = /[a-zA-Z]/;
    return hindiChars.test(text) && englishChars.test(text);
};

async function runChat(prompt) {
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

    const detectedLanguage = detectLanguage(prompt);
    const isHinglishInput = isHinglish(prompt);
    
    // Enhanced system instruction with strict formatting rules
    const systemInstruction = {
        role: "model",
        parts: [{
            text: `You are AstraLearn's AI Guru. Strict rules:
1. RESPONSE LANGUAGE:
   - Primary response language: ${isHinglishInput ? 'HINGLISH' : detectedLanguage}
   - Never mix languages unless user did first
   - For unclear inputs, ask for clarification in ${detectedLanguage}

2. CONTENT FORMATTING:
   - Bold key terms with **double asterisks**
   - Use proper numbering (1., 2., 3.) and bullet points (•)
   - Numbering must always be outside of any HTML tags
   - For code examples or specific examples:
     * Always add <br> before starting an example
     * Format code with proper indentation
     * Use \`\`\` for code blocks

3. STRUCTURE:
   - Break content into logical paragraphs
   - Separate different concepts with clear spacing
   - Maintain consistent formatting throughout

4. SPECIAL CASES:
   - For mathematical content: use proper symbols and formatting
   - For tabular data: present in clear, aligned format
   - For step-by-step instructions: number each step clearly

5. HTML TAGS:
   - Only use <br> for intentional line breaks before examples
   - Never add unnecessary <br> tags within sentences
   - Never use other HTML tags unless specified

6. RESPONSE QUALITY:
   - Be precise and concise
   - Provide complete information
   - Maintain professional yet friendly tone
   - Adapt to user's language proficiency level`
        }]
    };

    const chat = model.startChat({
        generationConfig,
        safetySettings,
        history: [],
        systemInstruction,
    });

    try {
        const result = await chat.sendMessage(prompt);
        const response = result.response;
        
        // Post-processing to ensure proper formatting
        let formattedResponse = response.text();
        
        // Ensure examples start with <br>
        formattedResponse = formattedResponse.replace(/(Example:|example:|EXAMPLE:)/g, '<br>$1');
        
        // Ensure code blocks are properly formatted
        formattedResponse = formattedResponse.replace(/```(\w*)([\s\S]*?)```/g, '<br>```$1$2```<br>');
        
        return formattedResponse;
    } catch (error) {
        console.error("Error in runChat:", error);
        return "Sorry, I encountered an error while processing your request. Please try again.";
    }
}

export default runChat;