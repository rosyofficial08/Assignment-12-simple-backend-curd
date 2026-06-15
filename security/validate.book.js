const validateBook = (req, res, next) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({
      success: false,
      message: "Title and Author are required"
    });
  }

  next();
};

module.exports = validateBook;