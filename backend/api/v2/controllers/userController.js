const service = require('../services/userService');
const { toRegisteredUserDTO, toSearchUserDTO  } = require('../mappers/userMapper');

const registerUser = async (req, res) => {
    try {
        const user = req.body;
        const newUser = await service.registerUser(user);
        res.status(201).json(toRegisteredUserDTO(newUser));
    } catch (error) {
        res.status(500).json({ message: 'Failed to register user', error: error.message });
    }
}

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await service.getUserById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(toSearchUserDTO(user));
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve user', error });
    }
}

module.exports = {
    registerUser,
    getUserById
}
