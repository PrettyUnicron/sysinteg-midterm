const toRegisteredUserDTO = (user) => {
    if (!user) return null;

    return {
        id: user.id,
        username: user.username,
        email: user.email
    };
};

const toSearchUserDTO = (user) => {
    if (!user) return null;

    return {
        id: user.id,
        username: user.username,
        profilePicture: user.profilePicture
    };
};

module.exports = { toRegisteredUserDTO, toSearchUserDTO };