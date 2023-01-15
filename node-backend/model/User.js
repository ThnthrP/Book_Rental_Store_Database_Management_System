const mongoose = require('mongoose');
const Schema = mongoose.Schema;

let User = new Schema({
    name: {
        type: String
    },
    user_tel: {
        type: String
    }
}, {
    collection: 'users'
})

module.exports = mongoose.model('User', User);

