const Book = require("../models/book.model");
const profileHandler = require("../handler/profile.handler");

const bookStoreController = async (req, res) => {
  try {
    const { BookName, BookTitle, BookAuthor, BookPrice, PublishedDate } = req.body;
    // ProfileImage may be uploaded (req.file) or sent as base64/url in req.body.ProfileImage
    if (!BookName || !BookTitle || !BookAuthor || !BookPrice) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    let profileImagePath = null;
    if (req.file) {
      // expects handlers/profile.handler.js to expose saveFromFile(file) -> returns path/url
      profileImagePath = await profileHandler.saveFromFile(req.file);
    } else if (req.body.ProfileImage) {
      // expects handlers/profile.handler.js to expose saveFromBase64(base64OrUrl) -> returns path/url
      profileImagePath = await profileHandler.saveFromBase64(req.body.ProfileImage);
    }

    const newBook = await Book.create({
      BookName,
      BookTitle,
      BookAuthor,
      BookPrice,
      PublishedDate: PublishedDate || new Date(),
      ProfileImage: profileImagePath,
    });

    res.status(201).json({ message: "Book added successfully", book: newBook });
  } catch (error) {
    console.error("Error in bookStoreController:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// pagination add in it
const bookListController = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 5);
    const skip = (page - 1) * limit;

    const totalBooks = await Book.countDocuments({});
    const totalPages = Math.ceil(totalBooks / limit) || 1;

    const books = await Book.find({})
      .sort({ PublishedDate: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      message: "Books retrieved successfully",
      totalBooks,
      totalPages,
      currentPage: page,
      pageSize: books.length,
      books,
    });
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
