import { Schema, model } from "mongoose";

const moduleSchema = new Schema({
  title: { type: String, required: true },
  course: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  lessons: [{ type: Schema.Types.ObjectId, ref: "Lesson" }]
}, { timestamps: true });

export default model("Module", moduleSchema);
