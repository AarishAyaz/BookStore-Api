const express = require('express');
const {getAllBooks,getSingleBookById,updateBook,addNewBook, deleteBook}= require('../controllers/books-controller')

//create express router
const router = express.Router();

//routes related to books
router.get('/get',getAllBooks);
router.get('/get/:id',getSingleBookById);
router.post('/add',addNewBook);
router.put('/update/:id',updateBook);
router.delete('/delete/:id',deleteBook);

module.exports= router;