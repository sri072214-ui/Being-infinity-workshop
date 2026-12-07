
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
console.log("Iam in server.js");
app.use(express.json());

const users = [
    {
        "id": 1,
        "name": "John Deo",
        "image": "john.png",
        "gender": "Male"
    },
    {
        "id": 2,
        "name": "Jane Deo",
        "image": "jane.png",
        "gender": "Female"
    }
];

var newId = 3;

// Find user index
function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            return i;
        }
    }
    return -1;
}

// GET all users
app.get("/api/users", function(req, res) {
    if (users.length == 0) {
        return res.status(200).json({
            "message": "0 users found",
            users
        });
    }

    return res.status(200).json(users);
});

// GET random user
app.get("/api/users/randomUser", function(req, res) {
    if (users.length == 0) {
        return res.status(404).json({
            "message": "No users available"
        });
    }

    var index = Math.floor(Math.random() * users.length);

    return res.status(200).json(users[index]);
});

// GET user by ID
app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "message": "User not found"
        });
    }

    return res.status(200).json(users[index]);
});

// POST - Create user
app.post("/api/users", function(req, res) {

    if (!req.body.name) {
        return res.status(400).json({
            "message": "Name is required"
        });
    }

    if (!req.body.gender) {
        return res.status(400).json({
            "message": "Gender is required"
        });
    }

    if (!req.body.image) {
        return res.status(400).json({
            "message": "Image is required"
        });
    }

    const newUser = {
        "id": newId++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    };

    users.push(newUser);

    return res.status(201).json({
        "message": "User Created Successfully",
        "newUser": newUser
    });
});

// PATCH - Update user
app.patch("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "message": "User not found"
        });
    }

    if (req.body.name !== undefined) {
        users[index].name = req.body.name;
    }

    if (req.body.gender !== undefined) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image !== undefined) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        "message": "User updated successfully",
        "Updated users": users[index]
    });
});

// DELETE - Delete user
app.delete("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "message": "User not found"
        });
    }

    var deletedUser = users.splice(index, 1);

    return res.status(200).json({
        "message": "User deleted successfully",
        "Deleted user": deletedUser[0]
    });
});

// Invalid JSON error handler
app.use(function(err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            "message": "Invalid JSON body"
        });
    }

    next(err);
});

// Start server
app.listen(port, function() {
    console.log("Server is running on port: http://localhost:" + port);
});
