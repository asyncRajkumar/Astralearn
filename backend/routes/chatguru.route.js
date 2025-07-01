import express from "express";
import {
  createSession,
  getSession,
  getSessions,
  addConversationToSession,
  addMessagesToConversation
} from "../controllers/chatGuru.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/', protectRoute, createSession); // Create new session with one conversation
router.get('/', protectRoute, getSessions); // All sessions
router.get('/:id', protectRoute, getSession); // Full session detail

router.post('/:id/conversation', protectRoute, addConversationToSession); // Add a new conversation
router.post('/:id/conversation/:conversationIndex/messages', protectRoute, addMessagesToConversation); // Add messages to one conversation

export default router;
