const express = require("express");

const {
    createSubmission,
    getMySubmissions,
    runCode
} = require("../controllers/submissionController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// CREATE SUBMISSION
// ==========================================

router.post(
    "/",
    protect,
    createSubmission
);

// ==========================================
// RUN CODE WITH CUSTOM INPUT
// ==========================================

router.post(
    "/run",
    protect,
    runCode
);

// ==========================================
// GET MY SUBMISSIONS
// ==========================================

router.get(
    "/my",
    protect,
    getMySubmissions
);

module.exports = router;