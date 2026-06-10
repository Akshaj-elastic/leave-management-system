const express = require("express");
const router = express.Router();
const authenticateUser = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    registerUser,
    loginUser,
    getAllUsers,
    getCurrentUser,
    createUser
} = require("../controllers/authController");

router.post("/login", loginUser);

router.get(
    "/users",
    authenticateUser,
    authorizeRoles("boss"),
    getAllUsers
);

router.get(
    "/me",
    authenticateUser,
    getCurrentUser
);

router.post(
    "/create-user",
    authenticateUser,
    authorizeRoles("manager", "boss"),
    createUser
);

module.exports = router;