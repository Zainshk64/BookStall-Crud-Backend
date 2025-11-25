const schema = require("mongoose").Schema;
const mongoose = require("mongoose");

const bookSchema = new schema({
  BookName: {
    type: String,
    required: true,
  },
  BookTitle: {
    type: String,
    required: true,
  },
  BookAuthor: {
    type: String,
    required: true,
  },
  BookPrice: {
    type: Number,
    required: true,
  },
  PublishedDate: {
    type: Date,

  },
  ProfileImage: {
    type: String,
  },  
});

module.exports = mongoose.model("Book", bookSchema);