let users = [];

function isValid(username) {
    return username && username.length > 0;
}

function authenticatedUser(username, password) {
    return users.find(user => user.username === username && user.password === password);
}

function addUser(username, password) {
    users.push({ username, password });
}

module.exports = { users, isValid, authenticatedUser, addUser };