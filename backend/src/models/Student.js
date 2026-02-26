import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  roll: { type: String, required: true, unique: true },
  course: String,
  year: String,
  email: String,
  contact: String,
  borrowedCount: { type: Number, default: 0 }
});

export const Student = mongoose.model("Student", studentSchema);
