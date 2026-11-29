
const Contest = require("../models/Contest");
const ContestProblem = require("../models/ContestProblem");
const mongoose = require("mongoose");

// ==========================================
// CREATE CONTEST (ADMIN)
// ==========================================

const createContest = async (req, res) => {
    try {
        const {
            title,
            description,
            startTime,
            endTime,
            problems
        } = req.body;

        if (!title || !startTime || !endTime) {
            return res.status(400).json({
                message: "Title, start time and end time are required"
            });
        }

        const start = new Date(startTime);
        const end = new Date(endTime);

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({
                message: "Invalid contest dates"
            });
        }

        if (start >= end) {
            return res.status(400).json({
                message: "End time must be after start time"
            });
        }

        if (problems !== undefined && !Array.isArray(problems)) {
            return res.status(400).json({
                message: "Problems must be an array"
            });
        }

        if (problems && problems.length > 0) {
            const uniqueProblems = [...new Set(problems.map(String))];

            if (
                uniqueProblems.length !== problems.length ||
                problems.some(id => !mongoose.isValidObjectId(id))
            ) {
                return res.status(400).json({
                    message: "Invalid or duplicate problem IDs"
                });
            }

            const problemCount = await ContestProblem.countDocuments({
                _id: { $in: problems }
            });

            if (problemCount !== problems.length) {
                return res.status(400).json({
                    message: "One or more contest problems do not exist"
                });
            }
        }

        const contest = await Contest.create({
            title,
            description,
            startTime: start,
            endTime: end,
            problems: problems || [],
            createdBy: req.user.userId,
            isPublished: false
        });

        res.status(201).json({
            message: "Contest created successfully. Publish it to make it visible.",
            contest
        });

    } catch (error) {
        console.error("Create contest error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// ==========================================
// PUBLISH CONTEST (ADMIN)
// ==========================================

const publishContest = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid contest ID"
            });
        }

        const contest = await Contest.findById(id);

        if (!contest) {
            return res.status(404).json({
                message: "Contest not found"
            });
        }

        if (contest.isPublished) {
            return res.status(400).json({
                message: "Contest is already published"
            });
        }

        if (contest.problems.length === 0) {
            return res.status(400).json({
                message: "Add at least one problem before publishing"
            });
        }

        if (new Date() >= contest.endTime) {
            return res.status(400).json({
                message: "Cannot publish a contest that has already ended"
            });
        }

        contest.isPublished = true;

        await contest.save();

        res.status(200).json({
            message: "Contest published successfully",
            contest
        });

    } catch (error) {
        console.error("Publish contest error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// ==========================================
// GET ALL PUBLISHED CONTESTS
// ==========================================

const getContests = async (req, res) => {
    try {
        const contests = await Contest.find({
            isPublished: true
        })
        .populate("problems", "title difficulty topics")
        .sort({ startTime: 1 });

        res.status(200).json({
            count: contests.length,
            contests
        });

    } catch (error) {
        console.error("Get contests error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// ==========================================
// GET ONE PUBLISHED CONTEST
// ==========================================

const getContestById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid contest ID"
            });
        }

        const contest = await Contest.findOne({
            _id: req.params.id,
            isPublished: true
        })
        .populate(
            "problems",
            "title description difficulty topics examples constraints starterCode testCases timeLimit memoryLimit supportedLanguages"
        );

        if (!contest) {
            return res.status(404).json({
                message: "Contest not found"
            });
        }

        res.status(200).json({
            contest
        });

    } catch (error) {
        console.error("Get contest error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// ==========================================
// JOIN CONTEST (USER)
// ==========================================

const joinContest = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid contest ID"
            });
        }

        const contest = await Contest.findById(req.params.id);

        if (!contest) {
            return res.status(404).json({
                message: "Contest not found"
            });
        }

        if (!contest.isPublished) {
            return res.status(400).json({
                message: "Contest is not published yet"
            });
        }

        const now = new Date();

        if (now >= contest.startTime) {
            return res.status(400).json({
                message: "Contest has already started"
            });
        }

        const alreadyJoined = contest.participants.some(
            participant =>
                participant.user.toString() === req.user.userId.toString()
        );

        if (alreadyJoined) {
            return res.status(400).json({
                message: "You already joined this contest"
            });
        }

        contest.participants.push({
            user: req.user.userId
        });

        await contest.save();

        res.status(200).json({
            message: "Contest joined successfully"
        });

    } catch (error) {
        console.error("Join contest error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};

// ==========================================
// EXPORT FUNCTIONS
// ==========================================

module.exports = {
    createContest,
    publishContest,
    getContests,
    getContestById,
    joinContest
};
