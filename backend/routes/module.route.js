const router = require("express").Router();
const { generateAiCourse } = require("../controllers/aiTutor.controller");

router.post("/generate", generateAiCourse);

module.exports = router;
