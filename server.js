const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const books = require('./booksdb.js');
const { users, isValid, authenticatedUser, addUser } = require('./users.js');

const app = express();
app.use(bodyParser.json());
app.use(cors());

let loggedUsers = [];

// ================= GENERAL USERS =================

// Task 1: Get all books
app.get('/', (req, res) => {
    res.json(books);
});

// Task 2: Get book by ISBN
app.get('/isbn/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    res.json(books[isbn]);
});

// Task 3: Get by Author
app.get('/author/:author', (req, res) => {
    const author = req.params.author;
    let result = {};

    Object.keys(books).forEach(id => {
        if (books[id].author.toLowerCase() == author.toLowerCase()) {
            result[id] = books[id];
        }
    });

    res.json(result);
});

// Task 4: Get by Title
app.get('/title/:title', (req, res) => {
    const title = req.params.title;
    let result = {};

    Object.keys(books).forEach(id => {
        if (books[id].title.toLowerCase() == title.toLowerCase()) {
            result[id] = books[id];
        }
    });

    res.json(result);
});

// Task 5: Get reviews
app.get('/review/:isbn', (req, res) => {
    const isbn = req.params.isbn;
    res.json(books[isbn].reviews);
});

// ================= USER =================

// Task 6 Register
app.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!isValid(username)) {
        return res.json({ msg: "Invalid username" });
    }

    if (users.find(u => u.username === username)) {
        return res.json({ msg: "User already exists" });
    }

    addUser(username, password);
    res.json({ msg: "User registered successfully" });
});

// Task 7 Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (authenticatedUser(username, password)) {
        const token = jwt.sign({ username }, 'secret', { expiresIn: '1h' });
        loggedUsers.push({ username, token });
        return res.json({ msg: "Login successful", token });
    }

    res.json({ msg: "Invalid login" });
});

// middleware
function verifyToken(req, res, next) {
    const token = req.headers['authorization'];

    if (!token) return res.json({ msg: "Token missing" });

    jwt.verify(token, 'secret', (err, user) => {
        if (err) return res.json({ msg: "Invalid token" });
        req.user = user;
        next();
    });
}

// Task 8 Add/Modify review
app.put('/customer/review/:isbn', verifyToken, (req, res) => {
    const isbn = req.params.isbn;
    const review = req.body.review;
    const username = req.user.username;

    books[isbn].reviews[username] = review;
    res.json({ msg: "Review added/updated" });
});

// Task 9 Delete review
app.delete('/customer/review/:isbn', verifyToken, (req, res) => {
    const isbn = req.params.isbn;
    const username = req.user.username;

    delete books[isbn].reviews[username];
    res.json({ msg: "Review deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

// Task 6 Register
app.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!isValid(username)) {
        return res.json({ msg: "Invalid username" });
    }

    if (users.find(u => u.username === username)) {
        return res.json({ msg: "User already exists" });
    }

    addUser(username, password);
    res.json({ msg: "User registered successfully" });
});

// Task 7 Login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (authenticatedUser(username, password)) {
        const token = jwt.sign({ username }, 'secret', { expiresIn: '1h' });
        loggedUsers.push({ username, token });
        return res.json({ msg: "Login successful", token });
    }

    res.json({ msg: "Invalid login" });
});