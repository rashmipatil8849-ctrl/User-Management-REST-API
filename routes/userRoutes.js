const express = require("express");
const router = express.Router();
const userController = require("../controllers/usercontroller");

// Routes
router.get("/", userController.getUsers);
router.post("/", userController.addUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

module.exports = router;
