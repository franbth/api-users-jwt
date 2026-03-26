const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/users", userController.createUser);
router.get("/users", userController.getUsers);
router.get("/users/:id", userController.getUserById);
//router.get("/users/:email", userController.getUserByEmail);
router.put("/users/:id", authMiddleware.verifyToken, userController.updateUser);
router.delete("/users/:id", authMiddleware.verifyToken, userController.deleteUser);

module.exports = router;