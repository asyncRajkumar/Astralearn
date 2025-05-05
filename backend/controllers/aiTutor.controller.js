import { generateCourseOutline } from "../services/geminiService";

export async function generateAiCourse(req, res) {
  try {
    const { topic, language } = req.body;

    const result = await generateCourseOutline(topic, language || "English");

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Failed to generate course", error });
  }
}
