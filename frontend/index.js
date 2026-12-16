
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

function randomUser() {

    fetch("https://randomuser.me/api/")

    .then(function(res) {
        return res.json();
    })

    .then(function(data) {

        var user = data.results[0];

        document.getElementById("user-name").innerHTML =
            user.name.first + " " + user.name.last;

        document.getElementById("user-email").innerHTML =
            user.email;

        document.getElementById("user-gender").innerHTML =
            user.gender;

        document.getElementById("user-image").src =
            user.picture.large;

    })

    .catch(function(err) {
        console.log("Error occurred:"+err);
    });
}
