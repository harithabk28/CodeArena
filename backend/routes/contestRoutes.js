
const express = require("express");

// Import controller functions
const {
    createContest,
    publishContest,
    getContests,
    getContestById,
    joinContest
} = require("../controllers/contestController");

// Import middleware
const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();


// ==========================================
// ADMIN ROUTES
// ==========================================

// Create contest
router.post("/", protect, admin, createContest);

// Publish contest
router.patch("/:id/publish", protect, admin, publishContest);


// ==========================================
// PUBLIC ROUTES
// ==========================================

// Get all published contests
router.get("/", getContests);

// Get one contest by ID
router.get("/:id", getContestById);


// ==========================================
// USER ROUTES
// ==========================================

// Join contest
router.post("/:id/join", protect, joinContest);


// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;
