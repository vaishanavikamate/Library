const Book = require("../models/Book");

// Add Book
exports.addBook = async (req, res) => {
  try {
    const { title, author, genre, totalCopies } = req.body;

    if (!title || !author || !totalCopies) {
      return res.status(400).json({
        message: "Required fields missing",
      });
    }

    const exist = await Book.findOne({ title, author });

    if (exist) {
      return res.status(400).json({
        message: "Book already exists",
      });
    }

    const book = await Book.create({
      title,
      author,
      genre,
      totalCopies,
      availableCopies: totalCopies,
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Books
exports.getBooks = async (req, res) => {
  try {
    let filter = {};

    if (req.query.search) {
      filter.title = {
        $regex: req.query.search,
        $options: "i",
      };
    }

    if (req.query.genre) {
      filter.genre = req.query.genre;
    }

    const books = await Book.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Book
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Book
exports.updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    const updatedFields = {};

    if (req.body.title) updatedFields.title = req.body.title;
    if (req.body.author) updatedFields.author = req.body.author;
    if (req.body.genre) updatedFields.genre = req.body.genre;

    if (req.body.totalCopies !== undefined) {
      const borrowed = book.totalCopies - book.availableCopies;

      if (req.body.totalCopies < borrowed) {
        return res.status(400).json({
          message: "Total copies cannot be less than borrowed copies",
        });
      }

      updatedFields.totalCopies = req.body.totalCopies;
      updatedFields.availableCopies = req.body.totalCopies - borrowed;
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { $set: updatedFields },
      { new: true }
    );

    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Book
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (book.availableCopies !== book.totalCopies) {
      return res.status(400).json({
        message: "Cannot delete. Book is currently borrowed.",
      });
    }

    await Book.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Book deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};