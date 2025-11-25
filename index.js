const express = require("express");
const connectDB = require("./database");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;
dotenv = require("dotenv");
dotenv.config();
connectDB();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Welcome to the Bookshop API");
});
app.use("/api/books", require("./routes/book.routes"));
app.use("/api/auth", require("./routes/auth.routes"));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
