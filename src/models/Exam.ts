import mongoose, { Schema, model, models } from 'mongoose';

const examSchema = new Schema({
  examId: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String },
  icon: { type: String }
}, { timestamps: true });

export default models.Exam || model("Exam", examSchema);
