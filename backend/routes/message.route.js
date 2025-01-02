import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { addMessage } from "../models/message.controller.js";

const router = express.Router();

router.post("/add", protectRoute, addMessage);

export default router;
