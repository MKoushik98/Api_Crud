
const express = require("express");
const app = express();

app.use(express.json()); // body parse করার জন্য

// Fake Database (In-memory)
let users = [
  { id: 1, name: "Koushik", email: "koushik@gmail.com" },
  { id: 2, name: "Rahul", email: "rahul@gmail.com" }
];

// 🔹 1. CREATE (POST)
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and Email required" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

// 🔹 2. READ ALL (GET)
app.get("/users", (req, res) => {
  res.json(users);
});

// 🔹 3. READ SINGLE (GET by ID)
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// 🔹 4. UPDATE (PUT)
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, email } = req.body;

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (name) user.name = name;
  if (email) user.email = email;

  res.json({ message: "User updated", user });
});

// 🔹 5. DELETE
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.json({ message: "User deleted" });
});

// Server Start
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
