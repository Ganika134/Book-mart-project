import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

// Get all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Add book
router.post("/", async (req, res) => {
  const { title, author, price, description, coverImage } = req.body;
  const book = new Book({ title, author, price, description, coverImage });
  await book.save();
  res.json(book);
});

// Get by ID
router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

export default router;
