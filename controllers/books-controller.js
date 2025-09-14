const { request } = require("express");
const Book = require("../models/book");

//controllers related to books

const getAllBooks = async (req, res) => {
  try {
    const Allbooks = await Book.find({});
    if (Allbooks.length > 0) {
      res.status(200).json({
        success: true,
        message: "List Books fetched successfully",
        data: Allbooks,
      });
    } else {
      res.status(404).json({
        success: false,
        message: "No Books found in the database",
      });
    }
  } catch (error) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Something went wrong Please try again",
    });
  }
};

const getSingleBookById = async (req, res) => {
  try {
    const getCurrentBookId = req.params.id;
    const bookdetailsbyId = await Book.findById(getCurrentBookId);
    if (!bookdetailsbyId) {
      res.status(404).json({
        success: false,
        message: "Book Id not found Please try with a different id!",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Book found successfully",
        data: bookdetailsbyId,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong Please try again",
    });
  }
};

const addNewBook = async (req, res) => {
  try {
    const NewBookFormData = req.body;
    const newlyCreatedBook = await Book.create(NewBookFormData);
    if (NewBookFormData) {
      res.status(201).json({
        success: true,
        message: "Book added Successfully",
        data: newlyCreatedBook,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong Please try again",
    });
  }
};

const updateBook = async (req, res) => {
  try {
    const getCurrentBookId = req.params.id;
    const updatedBookformdata = req.body;
    const updatedBook = await Book.findByIdAndUpdate(
      getCurrentBookId,
      updatedBookformdata,
      {
        new: true,
      }
    );
    if (!updateBook) {
      res.status(404).json({
        success: false,
        message: "Book with current id Not found to Update",
      });
    }
    res.status(200).json({
      success: true,
      message: "Book updated Successfuly",
      data: updatedBook,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong please try again",
    });
  }
};

const deleteBook = async (req, res) => {
  try {
    const getCurrentBookId = req.params.id;
    const deletedBook = await Book.findByIdAndDelete(getCurrentBookId);
    if (!deletedBook) {
      res.status(404).json({
        success: false,
        message: "Book with Current Id not found to be deleted",
      });
    }
    res.status(200).json({
      success: true,
      message: "Book deleted Successfully",
      data: deletedBook,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Something went wrong please try again",
    });
  }
};

module.exports = {
  getAllBooks,
  getSingleBookById,
  updateBook,
  addNewBook,
  deleteBook,
};
