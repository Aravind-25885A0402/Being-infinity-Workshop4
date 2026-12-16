
const express = require("express");
const path = require("path");

const app = express();
const port = 8000;

// Middleware
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "frontend")));

// Existing users
var users = [
    {
        id: 1,
        name: "john doe",
        email: "john.doe@example.com",
        gender: "male"
    },
    {
        id: 2,
        name: "jane smith",
        email: "jane.smith@example.com",
        gender: "female"
    }
];

var nextid = 3;

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// Get all users
app.get("/api/users", (req, res) => {
    return res.status(200).json(users);
});

// Add new user
app.post("/api/users", (req, res) => {

    var newUser = {
        id: nextid++,
        name: req.body.name,
        gender: req.body.gender,
        photo: req.body.photo
    };

    users.push(newUser);

    return res.status(201).json(newUser);
});

// Find user index
function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id === id) {
            return i;
        }
    }
    return -1;
}

// Get user by ID
app.get("/api/users/:id", (req, res) => {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    return res.status(200).json(users[index]);
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
