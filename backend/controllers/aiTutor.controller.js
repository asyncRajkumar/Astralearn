import { generateCourseOutline } from "../services/geminiService.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function generateAiCourse(req, res) {
  try {
    const { topic, language } = req.body;

    const result = await generateCourseOutline(topic, language || "English");

    // Normalize lesson content
    if (result.modules) {
      result.modules.forEach((mod) => {
        if (mod.lessons) {
          mod.lessons.forEach((lesson) => {
            lesson.content = lesson.content || lesson.description || lesson.explanation || "";
          });
        }
      });
    }

    res.status(200).json(result);
  } catch (error) {
    // Explicit error logging
    console.error("AI Tutor Generate Error:", error, error?.response?.data);
    res.status(500).json({ message: "Failed to generate course", error: error?.message || error });
  }
}

export async function generateLessonContent(req, res) {
  try {
    const { lessonTitle, moduleTitle, courseTitle } = req.body;
    const prompt = `Write a detailed, student-friendly explanation for the lesson \"${lessonTitle}\". This lesson is part of the module \"${moduleTitle}\" in the course \"${courseTitle}\". The explanation should be at least 200 words, clear, and engaging.`;
    const model = new GoogleGenerativeAI(process.env.GEMINI_KEY).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    let text = await result.response.text();
    text = text.replace(/```(?:json)?|```/g, '').trim();
    res.status(200).json({ content: text });
  } catch (error) {
    console.error("AI Lesson Content Error:", error);
    res.status(500).json({ message: "Failed to generate lesson content", error: error?.message || error });
  }
}

export async function generateModuleConclusion(req, res) {
  try {
    const { moduleTitle, lessons, courseTitle } = req.body;
    const prompt = `Write a concise conclusion (5-7 lines) summarizing the key takeaways of the module \"${moduleTitle}\" in the course \"${courseTitle}\". The module contains the following lessons: ${lessons.join(", ")}. Focus on what the student should remember and the practical value of the module.`;
    const model = new GoogleGenerativeAI(process.env.GEMINI_KEY).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    let text = await result.response.text();
    text = text.replace(/```(?:json)?|```/g, '').trim();
    console.log("AI Conclusion:", text);
    res.status(200).json({ conclusion: text });
  } catch (error) {
    console.error("AI Module Conclusion Error:", error);
    res.status(500).json({ message: "Failed to generate module conclusion", error: error?.message || error });
  }
}

export async function generateModuleQuiz(req, res) {
  try {
    const { moduleTitle, lessons, courseTitle } = req.body;
    const prompt = `Create a quiz of 3 multiple-choice questions (with 4 options each and the correct answer marked) based on the module \"${moduleTitle}\" in the course \"${courseTitle}\". The module contains these lessons: ${lessons.join(", ")}. Respond in JSON format: [{"question": "...", "options": ["A", "B", "C", "D"], "answer": "A"}]`;
    const model = new GoogleGenerativeAI(process.env.GEMINI_KEY).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    let text = await result.response.text();
    text = text.replace(/```(?:json)?|```/g, '').trim();
    console.log("Raw quiz text:", text);
    let quiz = [];
    try {
      quiz = JSON.parse(text);
    } catch (e) {
      return res.status(500).json({ message: "Failed to parse quiz JSON", raw: text });
    }
    res.status(200).json({ quiz });
  } catch (error) {
    console.error("AI Module Quiz Error:", error);
    res.status(500).json({ message: "Failed to generate module quiz", error: error?.message || error });
  }
}

export async function generateModuleContent(req, res) {
  try {
    const { moduleTitle, courseTitle } = req.body;
    const prompt = `Write a comprehensive, student-friendly explanation for the module \"${moduleTitle}\" in the course \"${courseTitle}\". The explanation should cover the main ideas, practical applications, and key takeaways for learners. Make it engaging and at least 300 words.`;
    const model = new GoogleGenerativeAI(process.env.GEMINI_KEY).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    let text = await result.response.text();
    text = text.replace(/```(?:json)?|```/g, '').trim();
    res.status(200).json({ content: text });
  } catch (error) {
    console.error("AI Module Content Error:", error);
    res.status(500).json({ message: "Failed to generate module content", error: error?.message || error });
  }
}

export async function generateLessonExample(req, res) {
  try {
    const { lessonTitle, moduleTitle, courseTitle } = req.body;
    const prompt = `Provide a practical example or code demonstration for the lesson \"${lessonTitle}\" in the module \"${moduleTitle}\" of the course \"${courseTitle}\".`;
    const model = new GoogleGenerativeAI(process.env.GEMINI_KEY).getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    let text = await result.response.text();
    text = text.replace(/```(?:[a-zA-Z]+)?|```/g, '').trim();
    res.status(200).json({ example: text });
  } catch (error) {
    res.status(500).json({ message: "Failed to generate example", error: error?.message || error });
  }
}
