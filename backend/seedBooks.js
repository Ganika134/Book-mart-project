const mongoose = require("mongoose");
const Book = require("./models/Book");
const books = require("./booksData.json"); // JSON with 60 book objects

mongoose.connect("mongodb://localhost:27017/yourdb")
  .then(async () => {
    await Book.deleteMany({});
    await Book.insertMany(books);
    console.log("Books seeded!");
    process.exit();
  })
  .catch(err => console.log(err));
