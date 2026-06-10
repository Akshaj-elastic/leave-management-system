const bcrypt = require("bcrypt");
const pool = require("../config/db");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;

        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if(!name || !email || !password || !role){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if(existingUser.rows.length > 0){
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const validRoles = [
            "engineer",
            "manager",
            "boss"
        ];
        
        if(!validRoles.includes(role)){
            return res.status(400).json({
                message: "Invalid role"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await pool.query(
            `INSERT INTO users
            (name, email, password, role)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [name, email, hashedPassword, role]
        );

        res.status(201).json({
            message: "User registered successfully",
            user: newUser.rows[0]
        });

    } catch(err){
        console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if(user.rows.length === 0){
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.rows[0].password
        );

        if(!isMatch){
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user.rows[0].id,
                role: user.rows[0].role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "4h"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch(err){
        console.log(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const getAllUsers = async (req, res) => {
    try {

        const users = await pool.query(
            `SELECT
                id,
                name,
                email,
                role,
                manager_id
             FROM users
             ORDER BY id`
        );

        res.status(200).json({
            users: users.rows
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const getCurrentUser = async (req, res) => {
    try {

        const user = await pool.query(
            `SELECT
                id,
                name,
                email,
                role,
                manager_id
             FROM users
             WHERE id = $1`,
            [req.user.id]
        );

        res.status(200).json(user.rows[0]);

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const createUser = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;

        const creatorRole = req.user.role;

        if (!name || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        if (
            creatorRole === "manager" &&
            role !== "engineer"
        ) {
            return res.status(403).json({
                message: "Managers can only create engineers"
            });
        }

        if (
            creatorRole === "boss" &&
            !["engineer", "manager"].includes(role)
        ) {
            return res.status(403).json({
                message: "Boss can only create managers and engineers"
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        const newUser = await pool.query(
            `INSERT INTO users
            (name, email, password, role)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, role`,
            [
                name,
                email,
                hashedPassword,
                role
            ]
        );

        res.status(201).json({
            message: "User created successfully",
            user: newUser.rows[0]
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
};

module.exports = {
    registerUser,
    loginUser,
    getAllUsers,
    getCurrentUser,
    createUser
};