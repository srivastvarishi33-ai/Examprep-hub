import mongoose, { Schema, model, models } from 'mongoose';

const subjectSchema = new Schema({
  subjectId: { type: String, required: true },
  examRef: { type: Schema.Types.ObjectId, ref: 'Exam', required: true },
  name: { type: String, required: true },
  icon: { type: String }
}, { timestamps: true });

export default models.Subject || model("Subject", subjectSchema);
