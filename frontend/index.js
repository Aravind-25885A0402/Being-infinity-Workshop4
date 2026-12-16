
var users = [
    {
        name: "john doe",
        email: "john.doe@example.com",
        gender: "male",
        image: "g.png.png"
    },
    {
        name: "jane doe",
        email: "jane.doe@example.com",
        gender: "female",
        image: "jane.png"
    }
];

var curid = 0;

function toggleUser() {
    curid = 1 - curid;

    document.getElementById("user-name").innerHTML = users[curid].name;

    document.getElementById("user-email").innerHTML = users[curid].email;

    document.getElementById("user-gender").innerHTML = users[curid].gender;

    document.getElementById("user-image").src = users[curid].image;
}
