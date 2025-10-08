import ChatSession from "../models/guru.model.js";

// ✅ Create a new chat session with one conversation
export const createSession = async (req, res) => {
  try {
    const { title, message } = req.body;

    const newSession = new ChatSession({
      user: req.user._id,
      conversations: title ? [{
        title,
        history: message? [{ type: 'Ai User', content: message }] : []
      }] : []
    });

    await newSession.save();
    res.status(201).json(newSession);
  } catch (error) {
    console.error('Error creating session:', error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all sessions for a user (summary view)
export const getSessions = async (req, res) => {
  try {
    const sessions = await ChatSession.find({ user: req.user._id })
      .sort({ updatedAt: -1 })
      .select('_id conversations.title createdAt updatedAt');

    res.json(sessions);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get a full session with all conversations and messages
export const getSession = async (req, res) => {
  try {
    const session = await ChatSession.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Return only required fields (title + conversations)
    res.json({
      _id: session._id,
      title: session.title || 'Untitled Chat',
      conversations: session.conversations || []
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    res.status(500).json({ message: error.message });
  }
};


// ✅ Add a new titled conversation with history to a session
export const addConversationToSession = async (req, res) => {
  try {
    const { title, messages } = req.body;

    if (!title || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ message: 'Title and at least one message are required' });
    }

    const session = await ChatSession.findOne({ _id: req.params.id, user: req.user._id });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    // Append new conversation with validated messages
    session.conversations.push({
      title,
      history: messages.map(msg => ({
        type: msg.type || 'AI Guru',
        content: msg.content,
        timestamp: msg.timestamp || new Date()
      }))
    });

    await session.save();

    res.status(200).json({ message: 'Conversation added successfully', session });
  } catch (error) {
    console.error('Error adding conversation:', error);
    res.status(500).json({ message: error.message });
  }
};


// ✅ Add messages to an existing conversation in a session
export const addMessagesToConversation = async (req, res) => {
  try {
    const { conversationIndex } = req.params;
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ message: 'Messages must be a non-empty array' });
    }

    const session = await ChatSession.findOne({ _id: req.params.id, user: req.user._id });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    if (!session.conversations[conversationIndex]) {
      return res.status(404).json({ message: 'Conversation not found' });
    }

    session.conversations[conversationIndex].history.push(...messages);
    session.updatedAt = Date.now();

    await session.save();
    res.status(200).json({ message: 'Messages added to conversation', session });
  } catch (error) {
    console.error('Error adding messages:', error);
    res.status(500).json({ message: error.message });
  }
};
