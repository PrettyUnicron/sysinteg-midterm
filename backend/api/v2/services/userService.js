const UserV2 = require('../models/userModel');

const registerUser = async (userData) => {
    const user = new UserV2(userData);
    return await user.save();
}  

const getUserById = async (id) => {
    return await UserV2.findOne({ id });
}

module.exports = {
    registerUser,
    getUserById
}