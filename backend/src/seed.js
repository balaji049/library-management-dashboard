import dotenv from "dotenv";
import mongoose from "mongoose";
import { Book } from "./models/Book.js";
import { Student } from "./models/Student.js";
import { Borrow } from "./models/Borrow.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

console.log("🌱 Seeding database...\n");

// ========================== BOOKS ==========================
const books = await Book.insertMany([
  { title: "Clean Code", author: "Robert C Martin", isbn: "9780132350884", year: 2008, category: "Programming", available: 6, totalBorrowed: 32 },
  { title: "Operating Systems Concepts", author: "Silberschatz", isbn: "9781119456339", year: 2018, category: "CS Core", available: 2, totalBorrowed: 28 },
  { title: "AI: A Modern Approach", author: "Russell & Norvig", isbn: "9780136042594", year: 2021, category: "Machine Learning", available: 3, totalBorrowed: 18 },
  { title: "Data Structures & Algorithms in C++", author: "Mark Allen Weiss", isbn: "9780321484882", year: 2014, category: "Programming", available: 0, totalBorrowed: 21 },
  { title: "DBMS", author: "Korth & Silberschatz", isbn: "9781259925974", year: 2015, category: "CS Core", available: 4, totalBorrowed: 24 },
  { title: "Deep Learning", author: "Ian Goodfellow", isbn: "9780262035613", year: 2016, category: "Machine Learning", available: 1, totalBorrowed: 14 },
  { title: "Compiler Design", author: "Aho & Ullman", isbn: "9780321484882", year: 2007, category: "CS Core", available: 2, totalBorrowed: 13 },
  { title: "Discrete Mathematics", author: "Rosen", isbn: "9780073383095", year: 2012, category: "Mathematics", available: 5, totalBorrowed: 17 },
]);

console.log("📚 Books inserted:", books.length);

// ========================== STUDENTS ==========================
const students = await Student.insertMany([
  { name: "Aarav Mehta", roll: "22AIML001", course: "AI & ML", year: "3rd Year", email: "aarav@example.com", contact: "9876543210", borrowedCount: 2 },
  { name: "Riya Sharma", roll: "23CSE012", course: "CSE", year: "2nd Year", email: "riya@example.com", contact: "9988776655", borrowedCount: 1 },
  { name: "Dev Patel", roll: "21CSE078", course: "CSE", year: "3rd Year", email: "devp@example.com", contact: "9123456789", borrowedCount: 3 },
  { name: "Sneha Nair", roll: "23AIML010", course: "AI & ML", year: "1st Year", email: "sneha@example.com", contact: "9876501234", borrowedCount: 4 },
  { name: "Yash Verma", roll: "22CSE034", course: "CSE", year: "2nd Year", email: "yash@example.com", contact: "9528741234", borrowedCount: 2 },
  { name: "Ishika Rao", roll: "21AIML020", course: "AI & ML", year: "3rd Year", email: "ishika@example.com", contact: "8975463289", borrowedCount: 1 },
]);

console.log("🧑‍🎓 Students inserted:", students.length);

// ========================== BORROW RECORDS ==========================

const sampleBorrow = [
  { student: students[0]._id, book: books[0]._id, issuedAt: new Date("2025-02-15"), dueDate: new Date("2025-02-25"), returnedAt: null },
  { student: students[1]._id, book: books[2]._id, issuedAt: new Date("2025-02-10"), dueDate: new Date("2025-02-18"), returnedAt: new Date("2025-02-17") },
  { student: students[3]._id, book: books[4]._id, issuedAt: new Date("2025-02-05"), dueDate: new Date("2025-02-15"), returnedAt: null },
  { student: students[2]._id, book: books[1]._id, issuedAt: new Date("2025-02-11"), dueDate: new Date("2025-02-20"), returnedAt: null },
];

await Borrow.insertMany(sampleBorrow);
console.log("📜 Borrow History Inserted:", sampleBorrow.length);

console.log("\n🌱 SEEDING COMPLETE — Dashboard Ready!");
process.exit(0);
