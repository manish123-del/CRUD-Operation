const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
app.use(express.json());

const users = new Map();

const isValidEmail = (email) => {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const isValidName = (name) =>
  typeof name === "string" && name.trim().length >= 2;
const isValidAge = (age) => Number.isInteger(age) && age > 0 && age <= 120;

app.get("/users", (req, res) => {
  res.json(Array.from(users.values()));
});

app.get("/users/:id", (req, res) => {
  const user = users.get(req.params.id);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, email, age } = req.body;
  const errors = [];

  if (!isValidName(name))
    errors.push("Name is required and must be at least 2 characters long.");
  if (!isValidEmail(email)) errors.push("A valid email is required.");
  if (!isValidAge(age))
    errors.push("Age is required and must be an integer between 1 and 120.");

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const id = randomUUID();
  const user = { id, name: name.trim(), email: email.trim(), age };
  users.set(id, user);
  res.status(201).json(user);
});

app.put("/users/:id", (req, res) => {
  const existingUser = users.get(req.params.id);
  if (!existingUser) {
    return res.status(404).json({ error: "User not found" });
  }

  const { name, email, age } = req.body;
  const errors = [];

  if (name !== undefined && !isValidName(name)) {
    errors.push("Name must be at least 2 characters long if provided.");
  }
  if (email !== undefined && !isValidEmail(email)) {
    errors.push("Email must be valid if provided.");
  }
  if (age !== undefined && !isValidAge(age)) {
    errors.push("Age must be an integer between 1 and 120 if provided.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const updatedUser = {
    ...existingUser,
    ...(name !== undefined ? { name: name.trim() } : {}),
    ...(email !== undefined ? { email: email.trim() } : {}),
    ...(age !== undefined ? { age } : {}),
  };

  users.set(req.params.id, updatedUser);
  res.json(updatedUser);
});

app.delete("/users/:id", (req, res) => {
  if (!users.has(req.params.id)) {
    return res.status(404).json({ error: "User not found" });
  }
  users.delete(req.params.id);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`CRUD API listening on port ${port}`);
});
