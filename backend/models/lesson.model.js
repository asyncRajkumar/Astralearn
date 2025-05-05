import mongoose from 'mongoose';

const lessonSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String },
  videoUrl: { type: String },
  module: { type: Schema.Types.ObjectId, ref: "Module", required: true },
}, { timestamps: true });

const Lesson = mongoose.model('Lesson', lessonSchema);
export default Lesson;
