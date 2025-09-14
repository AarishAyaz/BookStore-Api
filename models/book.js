const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true,'Book title is required'],
        trim : true,
        maxLength: [100,'Book Title length can not be more than 100 words']
    },
    author: {
        type: String,
        required: [true,'Author is required'],
        trim : [true],
    },
    year:{
        type: Number,
        required:[true,'Publication Year is required'],
        min : [1000,'Min year is 1000'],
        max : [new Date().getFullYear(),'Date can not be in the future']
    },
    createdAt : {
        type: Date,
        dafault : Date.now
    }

})

module.exports = mongoose.model('Book', bookSchema);
