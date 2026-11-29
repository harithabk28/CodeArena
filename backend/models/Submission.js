
const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
    {
        // User who submitted the code
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Regular problem (optional for contest submissions)
        problem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Problem",
            default: null
        },

        // Contest problem (optional for regular submissions)
        contestProblem: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ContestProblem",
            default: null
        },

        // Contest associated with this submission
        contest: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Contest",
            default: null
        },

        // Programming language
        language: {
            type: String,
            required: true
        },

        // Submitted source code
        code: {
            type: String,
            required: true
        },

        // Overall submission result
        status: {
            type: String,
            enum: [
                "Pending",
                "Running",
                "Accepted",
                "Wrong Answer",
                "Compilation Error",
                "Runtime Error",
                "Time Limit Exceeded"
            ],
            default: "Pending"
        },

        // Number of test cases passed
        testCasesPassed: {
            type: Number,
            default: 0
        },

        // Total number of test cases
        totalTestCases: {
            type: Number,
            default: 0
        },

        // Error information
        errorMessage: {
            type: String,
            default: ""
        },

        // Execution time in milliseconds
        executionTime: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Submission",
    submissionSchema
);
