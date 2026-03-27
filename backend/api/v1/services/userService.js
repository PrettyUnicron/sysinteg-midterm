const User = require('../models/userModel');

const registerUser = async (userData) => {
    const user = new User(userData);
    return await user.save();
}  

const getUserById = async (id) => {
    return await User.findOne({ id });
}

module.exports = {
    registerUser,
    getUserById
}