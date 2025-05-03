import {
	GoogleGenerativeAI,
	HarmBlockThreshold,
	HarmCategory,
  } from '@google/generative-ai';
  
  const MODEL_NAME = 'gemini-2.0-flash';
  const API_KEY = import.meta.env.VITE_GEMINI_KEY;
  
  // Added language detection function
  const detectLanguage = (text) => {
	const cleanText = text.trim();
	if (/[\u0900-\u097F]/.test(cleanText)) return 'HINDI';
	if (/[\u0C00-\u0C7F]/.test(cleanText)) return 'TELUGU';
	return 'ENGLISH';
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
	const systemInstruction = {
	  parts: [{
		text: `You are AstraLearn's AI Guru. Strict rules:
		1. Respond in ${detectedLanguage} matching the user's input style
		2. Keep technical terms in English with local explanation
			Example: ${detectedLanguage === 'HINDI' ? '"लूप (loop) का उपयोग..."' : '"లూప్ (loop) ఉపయోగం..."'}
		3. Never mix any languages unless user did first
		4. If user input is in Hinglish, respond in Hinglish
		5. For unclear inputs, ask for clarification in ${detectedLanguage}
		6. Bold key terms with proper numbering and bullet points
		7. Strictly follow this :-If there are any 'Example',code then must add html <br> tag before that to start it from new line
		8. Strictly follow this :-Do not add unneccessary html <br> tags in middle of any sentence
		9. Numbering should always out of the html tags`
		
		}]
	};
  
	const chat = model.startChat({
	  generationConfig,
	  safetySettings,
	  history: [],
	  systemInstruction,
	});
  
	const result = await chat.sendMessage(prompt);
	const response = result.response;
	return response.text();
  }
  
  export default runChat;