const express = require("express");
const { registerUser, loginUser, getUserProfile, deleteUser } = require("../controllers/userController");
const { authMiddleware, adminMiddleware } = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/profile", authMiddleware, getUserProfile)
router.delete("/deleteUser/:id", authMiddleware, roleMiddleware("admin"), deleteUser)

module.exports = router;