const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let Book = new Schema({
    name: {
        type: String
    },
    description: {
        type: String
    },
    author: {
        type: String
    },
    publisher: {
        type: String
    },
    category: {
        type: String
    },
    status: {
        type: String
    },
    user_tel: {
        type: String
    }
}, {
    collection: 'books'
})

module.exports = mongoose.model('Book', Book);

