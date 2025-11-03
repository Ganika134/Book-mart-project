import Book from "../models/Book.js";

export const getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

export const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
};

export const addBook = async (req, res) => {
  const { title, author, price, description, coverImage } = req.body;
  const book = new Book({ title, author, price, description, coverImage });
  await book.save();
  res.json(book);
};
