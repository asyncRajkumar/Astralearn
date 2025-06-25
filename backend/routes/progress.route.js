import express from "express";
import { markLessonComplete, getCompletedLessons, getUserProgress } from "../controllers/progress.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

// Mark a lesson as complete
router.post("/complete-lesson", protectRoute, markLessonComplete);

// Get overall user progress
router.get("/user-progress", protectRoute, getUserProgress);

// Get completed lessons for a course
router.get("/:courseId", protectRoute, getCompletedLessons);

export default router; 