const books = require("../models/library.model");

// Get all books
const getBooks = (req, res) => {
  res.status(200).json(books);
};

// Get book by id
const getBookById = (req, res) => {
  const book = books.find(
    book => book.id === Number(req.params.id)
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  res.status(200).json(book);
};

// Add book
const addBook = (req, res) => {
  const { title, author } = req.body;

  const newBook = {
    id: books.length + 1,
    title,
    author,
    available: true
  };

  books.push(newBook);

  res.status(201).json({
    message: "Book added successfully",
    data: newBook
  });
};

// Update book
const updateBook = (req, res) => {
  const book = books.find(
    book => book.id === Number(req.params.id)
  );

  if (!book) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  book.title = req.body.title;
  book.author = req.body.author;

  res.status(200).json({
    message: "Book updated successfully",
    data: book
  });
};

// Delete book
const deleteBook = (req, res) => {
  const index = books.findIndex(
    book => book.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  const deletedBook = books.splice(index, 1);

  res.status(200).json({
    message: "Book deleted successfully",
    data: deletedBook[0]
  });
};

module.exports = {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook
};