const express = require("express");
const app = express();
const userRoutes = require("./routes/userRoutes");

app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("User API is running...");
});

// User Routes
app.use("/users", userRoutes);

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
