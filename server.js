const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

app.post("/user", (req, res) => {
    const newUser = req.body;

    // Read users.json
    const data = fs.readFileSync("users.json", "utf8");
    const users = JSON.parse(data);

    // Check email
    const emailExists = users.some(
        user => user.email === newUser.email
    );

    if (emailExists) {
        return res.json({
            message: "Email already exists."
        });
    }

    // Add new user
    users.push(newUser);

    // Save to JSON file
    fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
    );

    res.json({
        message: "User added successfully."
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});








app.patch("/user/:id", (req, res) => {
    const id = req.params.id;

    const { name, age, email } = req.body;

    // Read JSON file
    const data = fs.readFileSync("users.json", "utf8");
    const users = JSON.parse(data);

    // Find user
    const user = users.find(user => user.id == id);

    // User not found
    if (!user) {
        return res.json({
            message: "User ID not found."
        });
    }

    // Update values
    if (name !== undefined) {
        user.name = name;
    }

    if (age !== undefined) {
        user.age = age;
    }

    if (email !== undefined) {
        user.email = email;
    }

    // Save changes
    fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
    );

    res.json({
        message: "User updated successfully."
    });
});






app.delete("/user/:id", (req, res) => {
    const id = req.params.id;

    // Read JSON file
    const data = fs.readFileSync("users.json", "utf8");
    const users = JSON.parse(data);

    // Check if user exists
    const userExists = users.some(user => user.id == id);

    if (!userExists) {
        return res.json({
            message: "User ID not found."
        });
    }

    // Delete user
    const updatedUsers = users.filter(user => user.id != id);

    // Save updated data
    fs.writeFileSync(
        "users.json",
        JSON.stringify(updatedUsers, null, 2)
    );

    res.json({
        message: "User deleted successfully."
    });
});
















const users = [
  {
    id: 1,
    name: "ali",
    age: 27,
    email: "user@email.com"
  },
  {
    id: 2,
    name: "ahmed",
    age: 25,
    email: "ahmed@email.com"
  }
];

app.get("/user/getByName", (req, res) => {
  const { name } = req.query;

  const user = users.find(
    (user) => user.name.toLowerCase() === name?.toLowerCase()
  );

  if (!user) {
    return res.status(404).json({
      message: "User name not found."
    });
  }

  res.json(user);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});








app.get("/user", (req, res) => {
    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({
                error: "Unable to read JSON file"
            });
        }

        const users = JSON.parse(data);
        res.json(users);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});








app.get("/user/filter", (req, res) => {
    const minAge = Number(req.query.minAge);

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Unable to read JSON file" });
        }

        const users = JSON.parse(data);

        const filteredUsers = users.filter(user => user.age >= minAge);

        if (filteredUsers.length === 0) {
            return res.json({ message: "no user found" });
        }

        res.json(filteredUsers);
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});






app.get("/user/:id", (req, res) => {
    const id = Number(req.params.id);

    fs.readFile("users.json", "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({
                error: "Unable to read JSON file"
            });
        }

        const users = JSON.parse(data);

        const user = users.find(user => user.id === id);

        if (!user) {
            return res.json({
                message: "User not found."
            });
        }

        res.json(user);
    });
});



