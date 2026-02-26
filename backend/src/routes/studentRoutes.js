import express from "express";
import { Student } from "../models/Student.js";

const router = express.Router();

// GET /api/students
router.get("/", async (req, res) => {
  try {
    const { search = "" } = req.query;

    const query = {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { roll: { $regex: search, $options: "i" } }
      ]
    };

    const students = await Student.find(
      search ? query : {}
    );
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch students" });
  }
});

export default router;
