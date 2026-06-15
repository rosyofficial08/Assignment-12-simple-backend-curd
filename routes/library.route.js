const express = require("express");

const router = express.Router();

const {
  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook
} = require("../controllers/library.controller");

const validateBook = require("../security/validate.book");

router.get("/", getBooks);

router.get("/:id", getBookById);

router.post("/", validateBook, addBook);

router.put("/:id", validateBook, updateBook);

router.delete("/:id", deleteBook);

module.exports = router;