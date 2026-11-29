const mongoose = require("mongoose");

// ==========================================
// TEST CASE SCHEMA
// ==========================================

const testCaseSchema = new mongoose.Schema(
    {
        input: {
            type: String,
            required: true
        },

        expectedOutput: {
            type: String,
            required: true
        },

        hidden: {
            type: Boolean,
            default: false
        }
    },
    {
        _id: false
    }
);


// ==========================================
// CONTEST PROBLEM SCHEMA
// ==========================================

const contestProblemSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: true
        },

        topics: [
            {
                type: String
            }
        ],

        examples: [
            {
                input: {
                    type: String
                },

                output: {
                    type: String
                },

                explanation: {
                    type: String
                }
            }
        ],

        constraints: [
            {
                type: String
            }
        ],

        starterCode: {
            type: String,
            default: ""
        },

        testCases: {
            type: [testCaseSchema],
            default: []
        },

        timeLimit: {
            type: Number,
            default: 2
        },

        memoryLimit: {
            type: Number,
            default: 256
        },

        supportedLanguages: [
            {
                type: String
            }
        ]
    },

    {
        timestamps: true
    }
);


// ==========================================
// EXPORT MODEL
// ==========================================

module.exports = mongoose.model(
    "ContestProblem",
    contestProblemSchema
);