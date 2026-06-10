const pool = require("../config/db");

const createLeaveRequest = async (req, res) => {
    try {

        const { reason, start_date, end_date } = req.body;

        const employee_id = req.user.id;

        if(!reason || !start_date || !end_date){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if(new Date(start_date) > new Date(end_date)){
            return res.status(400).json({
                message: "Start date cannot be after end date"
            });
        }

        const newLeave = await pool.query(
            `INSERT INTO leave_requests
            (employee_id, reason, start_date, end_date)
            VALUES ($1, $2, $3, $4)
            RETURNING *`,
            [employee_id, reason, start_date, end_date]
        );

        res.status(201).json({
            message: "Leave request created successfully",
            leave: newLeave.rows[0]
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const getMyLeaves = async (req, res) => {
    try {

        const employee_id = req.user.id;

        const leaves = await pool.query(
            `SELECT *
             FROM leave_requests
             WHERE employee_id = $1
             ORDER BY created_at DESC`,
            [employee_id]
        );

        res.status(200).json({
            leaves: leaves.rows
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const getPendingLeaves = async (req, res) => {
    try {

        const pendingLeaves = await pool.query(
            `SELECT
                lr.id,
                lr.reason,
                lr.start_date,
                lr.end_date,
                lr.status,
                u.name,
                u.email
             FROM leave_requests lr
             JOIN users u
             ON lr.employee_id = u.id
             WHERE lr.status = 'pending'
             ORDER BY lr.created_at DESC`
        );

        res.status(200).json({
            leaves: pendingLeaves.rows
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const approveLeave = async (req, res) => {
    try {

        const { id } = req.params;

        const updatedLeave = await pool.query(
            `UPDATE leave_requests
             SET status = 'approved'
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if(updatedLeave.rows.length === 0){
            return res.status(404).json({
                message: "Leave request not found"
            });
        }

        res.status(200).json({
            message: "Leave approved successfully",
            leave: updatedLeave.rows[0]
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const rejectLeave = async (req, res) => {
    try {

        const { id } = req.params;

        const updatedLeave = await pool.query(
            `UPDATE leave_requests
             SET status = 'rejected'
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if(updatedLeave.rows.length === 0){
            return res.status(404).json({
                message: "Leave request not found"
            });
        }

        res.status(200).json({
            message: "Leave rejected successfully",
            leave: updatedLeave.rows[0]
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

const getAllLeaves = async (req, res) => {
    try {

        const leaves = await pool.query(
            `SELECT
                lr.id,
                lr.reason,
                lr.start_date,
                lr.end_date,
                lr.status,
                lr.created_at,
                u.name,
                u.email,
                u.role
             FROM leave_requests lr
             JOIN users u
             ON lr.employee_id = u.id
             ORDER BY lr.created_at DESC`
        );

        res.status(200).json({
            leaves: leaves.rows
        });

    } catch(err) {

        console.error(err);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

module.exports = {
    createLeaveRequest,
    getMyLeaves,
    getPendingLeaves,
    approveLeave,
    rejectLeave,
    getAllLeaves
};