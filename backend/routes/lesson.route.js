const router = require("express").Router();
import { generateAiCourse } from "../controllers/aiTutor.controller";

router.post("/generate", generateAiCourse);

export default router;
