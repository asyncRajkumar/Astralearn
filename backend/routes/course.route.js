import express from 'express';
import { createCourse, deleteCourse, getUserCourses, updateCourse, getAllCourses, getCourseById } from '../controllers/course.controller.js';
import { protectRoute } from '../middleware/auth.middleware.js';

import { generateAiCourse } from '../controllers/aiTutor.controller.js';


const router = express.Router();

router.post('/add',protectRoute ,createCourse);
router.get('/all', getAllCourses);
router.get('/user/:userId', getUserCourses);
router.patch('/:id',protectRoute,updateCourse);
router.delete('/:id',protectRoute,deleteCourse);
router.post("/generate", generateAiCourse);
router.get('/:id', getCourseById);

export default router;