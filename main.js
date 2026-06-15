const express = require("express");

const app = express();

app.use(express.json());

const libraryRoutes = require("./routes/library.route");

app.use("/api/books", libraryRoutes);

const port = 8080;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});