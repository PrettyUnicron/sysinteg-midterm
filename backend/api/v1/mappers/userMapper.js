const toRegisteredUserDTO = (user) => {
    if (!user) return null;

    return {
        id: user.id,
        username: user.username,
        emailAddress: user.emailAddress
    };
};

const toSearchUserDTO = (user) => {
    if (!user) return null;

    return {
        id: user.id,
        username: user.username,
    };
};

module.exports = { toRegisteredUserDTO, toSearchUserDTO };