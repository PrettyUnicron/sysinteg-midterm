const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    id: { type : String, required : true, unique: true },
    username: { type : String, required : true },
    password: { type : String, required : true },
    email: { type : String, required : true, unique: true },
    profilePicture: { type : String, required : false }
});

module.exports = mongoose.model('UserV2', userSchema);