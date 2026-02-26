import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  isbn: String,
  year: Number,
  category: String,
  available: { type: Number, default: 0 },
  totalBorrowed: { type: Number, default: 0 } // for popular books
});

export const Book = mongoose.model("Book", bookSchema);
