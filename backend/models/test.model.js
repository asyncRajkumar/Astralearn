import mongoose from 'mongoose';

const testSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  skillAreas: [{
    type: String,
    required: true
  }],
  knowledgeLevel: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    required: true
  },
  testType: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  },
  correctAnswers: {
    type: Number,
    required: true
  },
  completedAt: {
    type: Date,
    default: Date.now
  },
  isPassed: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Calculate pass status based on score
const calculatePassStatus = function() {
  return this.score >= 70;
};

testSchema.methods.calculatePassStatus = calculatePassStatus;

testSchema.pre('save', function(next) {
  this.isPassed = this.calculatePassStatus();
  next();
});

const Test = mongoose.model('Test', testSchema);
export default Test;
