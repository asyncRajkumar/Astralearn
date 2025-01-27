import express from "express";
import { addCourse, deleteCourse, getAllCourses, getPublicProfile, getSuggestedConnections, updateCourse, updateProfile } from "../controllers/user.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/suggestions", protectRoute, getSuggestedConnections);
router.put("/profile",protectRoute, updateProfile);

router.post("/addCourse",protectRoute, addCourse);
router.post("/updateCourse",protectRoute, updateCourse);
router.post("/deleteCourse",protectRoute, deleteCourse);

router.get("/:username", protectRoute, getPublicProfile);
router.get("/allCourses/:userId", protectRoute, getAllCourses);



export default router;
