import mongoose from "mongoose";

const borrowSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  issuedAt: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnedAt: { type: Date }
});

// helper virtuals could be added later

export const Borrow = mongoose.model("Borrow", borrowSchema);
