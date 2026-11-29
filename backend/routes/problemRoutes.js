const express = require("express");

const {
    createProblem,
    getProblems,
    getProblemById
} = require("../controllers/problemController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Get all problems
router.get("/", getProblems);


// Get one problem
router.get("/:id", getProblemById);


// Create problem
router.post("/", protect, createProblem);


module.exports = router;