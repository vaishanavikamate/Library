const express = require("express");
const router = express.Router();

const {
  addBook,
  getBooks,
  getBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// Add Book
router.post("/add", addBook);

// Get All Books
router.get("/", getBooks);

// Update Book
router.put("/update/:id", updateBook);

// Delete Book
router.delete("/delete/:id", deleteBook);

// Get Single Book (ALWAYS LAST)
router.get("/:id", getBook);

module.exports = router;