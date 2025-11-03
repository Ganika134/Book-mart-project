const Book = require("../models/Book");
const User = require("../models/User");

// Books
exports.addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
exports.updateBook = async (req, res) => { /* similar */ };
exports.deleteBook = async (req, res) => { /* similar */ };

// Users
exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};
