require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./src/config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Database Error");
    }
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const authRoutes = require("./src/routes/authRoutes");

app.use("/api/auth", authRoutes);

const authenticateUser = require("./src/middleware/authMiddleware");

app.get(
    "/profile",
    authenticateUser,
    (req, res) => {
        res.json({
            message: "Protected Route",
            user: req.user
        });
    }
);

const authorizeRoles = require("./src/middleware/roleMiddleware");

app.get(
    "/manager",
    authenticateUser,
    authorizeRoles("manager"),
    (req, res) => {
        res.json({
            message: "Welcome Manager"
        });
    }
);

app.get(
    "/boss",
    authenticateUser,
    authorizeRoles("boss"),
    (req, res) => {
        res.json({
            message: "Welcome Boss"
        });
    }
);

app.get(
    "/approve-leave",
    authenticateUser,
    authorizeRoles("manager", "boss"),
    (req, res) => {
        res.json({
            message: "Leave Approved Route"
        });
    }
);

const leaveRoutes = require("./src/routes/leaveRoutes");

app.use("/api/leaves", leaveRoutes);