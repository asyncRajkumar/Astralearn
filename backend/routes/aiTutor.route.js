import express from "express";
import { generateAiCourse, generateLessonContent, generateModuleConclusion, generateModuleQuiz, generateModuleContent, generateLessonExample } from "../controllers/aiTutor.controller.js"; 

const router = express.Router();

router.post("/generate", generateAiCourse);
router.post("/generate-lesson", generateLessonContent);
router.post("/generate-conclusion", generateModuleConclusion);
router.post("/generate-quiz", generateModuleQuiz);
router.post("/generate-module-content", generateModuleContent);
router.post("/generate-example", generateLessonExample);

export default router;