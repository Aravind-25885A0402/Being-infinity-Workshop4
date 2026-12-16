const express = require("express");
const path = require("path");

const app = express();
const port = 8000;

// Serve CSS, JavaScript and other frontend files
app.use(express.static(path.join(__dirname, "frontend")));  
var users=[
    {
        "id":1,
        name: "john doe",
        email: "john.doe@example.com",
        gender: "male"
    },
    {
        "id":2,
        name: "jane smith",
        email: "jane.smith@example.com",
        gender: "female"
    }
];


// Explicitly open index.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "frontend", "index.html"));
});
app.get("/api/users", (req, res) => {
    return res.status(200).json(users);
})
function fileIndeex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users/:id", function(req, res) {
    var id=Number(req.params.id);
    var index=fileIndeex(id);
    if(index==-1){
        return res.status(404).json({message:"User not found"});
    }
    return res.status(200).json(users[index]);
});
// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
})