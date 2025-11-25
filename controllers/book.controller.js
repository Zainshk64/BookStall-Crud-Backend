const Book = require("../models/book.model");

const bookStoreController = async (req, res) => {
  try {
    const { BookName, BookTitle, BookAuthor, BookPrice, PublishedDate } =
      req.body;
    if (!BookName || !BookTitle || !BookAuthor || !BookPrice) {
      return res
        .status(400)
        .json({ message: "All required fields must be filled" });
    }

    const newBook = await Book.insertOne({
      BookName,
      BookTitle,
      BookAuthor,
      BookPrice,
      PublishedDate: PublishedDate || new Date(),
    });
    res.status(201).json({ message: "Book added successfully", book: newBook });
  } catch (error) {
    console.error("Error in bookStoreController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const bookListController = async (req, res) => {
  try {
    const books = await Book.find({});
    res.status(200).json({  message: "Books retrieved successfully"  ,totalBooks: books.length  , books});
  } catch (error) {
    console.error("Error in bookListController:", error);
    res.status(500).json({ message: "Internal server error" });
  } 
};


const bookDeleteController = async (req, res) => {
  try {
    const { id } = req.params;  
    const deletedBook = await Book.findByIdAndDelete(id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    } 
    res.status(200).json({ message: "Book deleted successfully", book: deletedBook });
  } catch (error) {

    console.error("Error in bookDeleteController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


const bookUpdateController = async (req, res) => {
  try {
    const { id } = req.params;
    const { BookName, BookTitle, BookAuthor, BookPrice, PublishedDate } =
      req.body; 
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { BookName, BookTitle, BookAuthor, BookPrice, PublishedDate },
      { new: true }
    );
    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.status(200).json({ message: "Book updated successfully", book: updatedBook });
  } catch (error) {
    console.error("Error in bookUpdateController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


module.exports = {
  bookStoreController,
  bookListController,
  bookDeleteController,
  bookUpdateController,
};
