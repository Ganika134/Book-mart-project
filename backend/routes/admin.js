const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");
const { addBook, updateBook, deleteBook, getUsers } = require("../controllers/adminController");

router.use(authMiddleware, adminMiddleware);

router.post("/books", addBook);
router.put("/books/:id", updateBook);
router.delete("/books/:id", deleteBook);
router.get("/users", getUsers);

module.exports = router;
