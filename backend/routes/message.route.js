import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { addMessage, getMessages } from "../models/message.controller.js";

const router = express.Router();

router.post("/add", protectRoute, addMessage);
router.get('/latestMessages',protectRoute,getMessages);

export default router;
