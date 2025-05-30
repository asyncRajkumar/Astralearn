import express from "express";
import { generateAiCourse, generateLessonContent, generateModuleConclusion, generateModuleQuiz, generateModuleContent } from "../controllers/aiTutor.controller.js"; 

const router = express.Router();

router.post("/generate", generateAiCourse);
router.post("/generate-lesson", generateLessonContent);
router.post("/generate-conclusion", generateModuleConclusion);
router.post("/generate-quiz", generateModuleQuiz);
router.post("/generate-module-content", generateModuleContent);

export default router;