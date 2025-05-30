import express from "express";
import { generateAiCourse } from "../controllers/aiTutor.controller.js"; 

const router = express.Router();

router.post("/generate", generateAiCourse);

export default router;

