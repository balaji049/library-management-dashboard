import express from "express";
import { Book } from "../models/Book.js";

const router = express.Router();

// GET /api/books
router.get("/", async (req, res) => {
  try {
    const { search = "", category } = req.query;

    const query = {
      title: { $regex: search, $options: "i" }
    };

    if (category && category !== "All") {
      query.category = category;
    }

    const books = await Book.find(query);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch books" });
  }
});

// (Later: POST, PUT, DELETE for CRUD)

export default router;
