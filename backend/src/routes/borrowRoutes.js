import express from "express";
import { Borrow } from "../models/Borrow.js";

const router = express.Router();

// GET /api/borrows/history
router.get("/history", async (req, res) => {
  try {
    const history = await Borrow.find({})
      .sort({ issuedAt: -1 })
      .limit(20)
      .populate("student", "name roll")
      .populate("book", "title");

    const mapped = history.map((entry) => ({
      date: entry.issuedAt,
      book: entry.book?.title,
      student: entry.student?.name,
      status: entry.returnedAt ? "Returned" : (entry.dueDate < new Date() ? "Late" : "Borrowed")
    }));

    res.json(mapped);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch history" });
  }
});

// GET /api/borrows/due-soon
router.get("/due-soon", async (req, res) => {
  try {
    const now = new Date();
    const inThreeDays = new Date();
    inThreeDays.setDate(now.getDate() + 3);

    const dueSoon = await Borrow.find({
      returnedAt: null,
      dueDate: { $gte: now, $lte: inThreeDays }
    })
      .sort({ dueDate: 1 })
      .populate("student", "name")
      .populate("book", "title");

    const mapped = dueSoon.map((entry) => ({
      book: entry.book?.title,
      student: entry.student?.name,
      dueDate: entry.dueDate
    }));

    res.json(mapped);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch due-soon data" });
  }
});

export default router;
