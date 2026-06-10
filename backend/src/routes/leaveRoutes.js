const express = require("express");
const router = express.Router();

const {
    createLeaveRequest,
    getMyLeaves,
    getPendingLeaves,
    approveLeave,
    rejectLeave,
    getAllLeaves
} = require("../controllers/leaveController");

const authenticateUser = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post(
    "/",
    authenticateUser,
    authorizeRoles("engineer"),
    createLeaveRequest
);

router.get(
    "/my-leaves",
    authenticateUser,
    authorizeRoles("engineer"),
    getMyLeaves
);

router.get(
    "/pending",
    authenticateUser,
    authorizeRoles("manager", "boss"),
    getPendingLeaves
);

router.patch(
    "/:id/approve",
    authenticateUser,
    authorizeRoles("manager", "boss"),
    approveLeave
);

router.patch(
    "/:id/reject",
    authenticateUser,
    authorizeRoles("manager", "boss"),
    rejectLeave
);

router.get(
    "/all",
    authenticateUser,
    authorizeRoles("boss"),
    getAllLeaves
);

module.exports = router;