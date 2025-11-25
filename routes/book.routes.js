const express = require("express");
const {
  bookStoreController,
  bookListController,
  bookDeleteController,
  bookUpdateController,
} = require("../controllers/book.controller");

const router = express.Router();

// Add a new book
router.post("/addbook", bookStoreController);
router.get("/getbook", bookListController);
router.delete("/deletebook/:id", bookDeleteController);
router.put("/updatebook/:id", bookUpdateController);

module.exports = router;
