import mongoose from "mongoose";

// Message schema (one message)
const messageSchema = new mongoose.Schema({
  type: {
    type: String,
    // enum: ['User', 'AI Guru']
    default:'AI Guru'
    // required: true
  },
  content: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, { _id: false });

// Conversation schema (one titled conversation)
const conversationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  type: {
    type: String,
    // enum: ['User', 'AI Guru']
    default:'user'
    // required: true
  },
  history: [messageSchema]
}, { _id: false });

// Chat session schema (user's session with multiple conversations)
const chatSessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  conversations: [conversationSchema], // Each session has multiple titled conversations
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update timestamp before saving
chatSessionSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

const ChatSession = mongoose.model('ChatSession', chatSessionSchema);
export default ChatSession;
