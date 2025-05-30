import { GoogleGenerativeAI } from "@google/generative-ai";

console.log('Gemini Key:', process.env.GEMINI_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);

export async function generateCourseOutline(topic, language) {
  const prompt = `
    Generate a complete online course on the topic "${topic}" in ${language}.
    Include:
    - Course title & description
    - At least 5-6 modules
    - Each module should contain 2-3 lessons
    - Each lesson should have a title and 100-150 word explanation.
    
    Respond in JSON format like:
    {
      "title": "...",
      "description": "...",
      "modules": [
        {
          "title": "...",
          "lessons": [
            { "title": "...", "content": "..." }
          ]
        }
      ]
    }
  `;

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const result = await model.generateContent(prompt);
  let text = await result.response.text();

  // Remove code block markers if present
  text = text.replace(/```json|```/g, '').trim();

  return JSON.parse(text);
}
