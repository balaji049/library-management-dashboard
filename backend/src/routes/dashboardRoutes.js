import express from "express";
import { Book } from "../models/Book.js";
import { Student } from "../models/Student.js";
import { Borrow } from "../models/Borrow.js";

const router = express.Router();

// GET /api/dashboard/stats
router.get("/stats", async (req, res) => {
  try {
    const totalBorrowed = await Borrow.countDocuments({});
    const activeIssues = await Borrow.countDocuments({ returnedAt: null });

    const now = new Date();
    const overdueCount = await Borrow.countDocuments({
      returnedAt: null,
      dueDate: { $lt: now }
    });

    // returned today:
    const startOfDay = new Date();
    startOfDay.setHours(0,0,0,0);
    const returnedToday = await Borrow.countDocuments({
      returnedAt: { $gte: startOfDay }
    });

    res.json({
      totalBorrowed,
      activeIssues,
      overdueCount,
      returnedToday
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

// GET /api/dashboard/popular-books
router.get("/popular-books", async (req, res) => {
  try {
    const books = await Book.find({})
      .sort({ totalBorrowed: -1 })
      .limit(5)
      .select("title totalBorrowed");

    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch popular books" });
  }
});

export default router;
