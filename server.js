const express = require("express");
const path = require("path");

const app = express();
const port = 8000;

// Serve CSS, JavaScript and other frontend files
app.use(express.static(path.join(__dirname, "frontend")));

// Explicitly open index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});