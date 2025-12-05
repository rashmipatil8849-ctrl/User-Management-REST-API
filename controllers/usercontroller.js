const fs = require("fs");
const path = require("path");

const usersFilePath = path.join(__dirname, "../data/users.json");

// Helper function to read file
const readUsers = () => {
  const data = fs.readFileSync(usersFilePath);
  return JSON.parse(data);
};

// Helper function to write file
const writeUsers = (data) => {
  fs.writeFileSync(usersFilePath, JSON.stringify(data, null, 2));
};

// GET all users
exports.getUsers = (req, res) => {
  const users = readUsers();
  res.json(users);
};

// ADD new user
exports.addUser = (req, res) => {
  const users = readUsers();
  const newUser = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
  };

  users.push(newUser);
  writeUsers(users);

  res.json({ message: "User added", user: newUser });
};

// UPDATE user
exports.updateUser = (req, res) => {
  const users = readUsers();
  const { id } = req.params;
  const { name, email } = req.body;

  const updatedUsers = users.map((u) =>
    u.id == id ? { ...u, name, email } : u
  );

  writeUsers(updatedUsers);

  res.json({ message: "User updated" });
};

// DELETE user
exports.deleteUser = (req, res) => {
  const users = readUsers();
  const { id } = req.params;

  const updatedUsers = users.filter((u) => u.id != id);

  writeUsers(updatedUsers);

  res.json({ message: "User deleted" });
};
