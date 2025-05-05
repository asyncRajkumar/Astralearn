const Module = require("../models/module.model").default;
const Course = require("../models/course.model");

exports.createModule = async (req, res) => {
  try {
    const { courseId, title } = req.body;
    const module = await Module.create({ course: courseId, title });

    await Course.findByIdAndUpdate(courseId, { $push: { modules: module._id } });

    res.status(201).json(module);
  } catch (error) {
    res.status(500).json({ message: "Failed to create module", error });
  }
};
