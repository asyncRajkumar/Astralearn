const Lesson = require("../models/lesson.model").default;
const Module = require("../models/module.model").default;

exports.createLesson = async (req, res) => {
  try {
    const { moduleId, title, content, videoUrl } = req.body;

    const lesson = await Lesson.create({
      module: moduleId,
      title,
      content,
      videoUrl,
    });

    await Module.findByIdAndUpdate(moduleId, { $push: { lessons: lesson._id } });

    res.status(201).json(lesson);
  } catch (error) {
    res.status(500).json({ message: "Failed to create lesson", error });
  }
};
