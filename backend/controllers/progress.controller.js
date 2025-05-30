import User from "../models/user.model.js";
import mongoose from "mongoose";

// Mark a lesson as complete for a user
export const markLessonComplete = async (req, res) => {
  try {
    console.log("User:", req.user);
    console.log("Body:", req.body);
    const userId = req.user._id;
    let { courseId, moduleId, lessonId } = req.body;

    // Cast to ObjectId if possible, otherwise use as string (for sample data)
    try {
      courseId = mongoose.Types.ObjectId.isValid(courseId) ? new mongoose.Types.ObjectId(courseId) : courseId;
      moduleId = mongoose.Types.ObjectId.isValid(moduleId) ? new mongoose.Types.ObjectId(moduleId) : moduleId;
      lessonId = mongoose.Types.ObjectId.isValid(lessonId) ? new mongoose.Types.ObjectId(lessonId) : lessonId;
    } catch (e) {}

    // Prevent duplicate completion
    const user = await User.findById(userId);
    if (!user.completedLessons) {
      user.completedLessons = [];
    }
    const alreadyCompleted = user.completedLessons.some(
      (item) =>
        item.courseId.toString() === courseId.toString() &&
        item.moduleId.toString() === moduleId.toString() &&
        item.lessonId.toString() === lessonId.toString()
    );
    if (alreadyCompleted) {
      return res.status(200).json({ message: "Lesson already marked as complete." });
    }

    user.completedLessons.push({ courseId, moduleId, lessonId });
    await user.save();
    res.status(200).json({ message: "Lesson marked as complete." });
  } catch (error) {
    console.error("Mark lesson complete error:", error);
    res.status(500).json({ message: "Failed to mark lesson as complete", error });
  }
};

// Get completed lessons for a user in a course
export const getCompletedLessons = async (req, res) => {
  try {
    const userId = req.user._id;
    let { courseId } = req.params;
    try {
      courseId = mongoose.Types.ObjectId.isValid(courseId) ? new mongoose.Types.ObjectId(courseId) : courseId;
    } catch (e) {}
    const user = await User.findById(userId);
    const completed = user.completedLessons.filter(
      (item) => item.courseId.toString() === courseId.toString()
    );
    res.status(200).json({ completedLessons: completed });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch completed lessons", error });
  }
}; 