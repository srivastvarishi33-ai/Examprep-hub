import mongoose, { Schema, model, models } from 'mongoose';

const questionSchema = new Schema({
  subjectRef: { type: Schema.Types.ObjectId, ref: 'Subject' },
  text: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOptionIndex: { type: Number, required: true },
  explanation: { type: String },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
  isPyq: { type: Boolean, default: false },
  year: { type: Number }
}, { timestamps: true });

export default models.Question || model("Question", questionSchema);
