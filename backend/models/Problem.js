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
// PROBLEM SCHEMA
// ==========================================

const problemSchema = new mongoose.Schema(
    {
        // Problem title
        title: {
            type: String,
            required: true,
            trim: true
        },


        // Problem description
        description: {
            type: String,
            required: true
        },


        // Easy / Medium / Hard
        difficulty: {
            type: String,
            enum: ["Easy", "Medium", "Hard"],
            required: true
        },


        // Topics
        topics: [
            {
                type: String
            }
        ],


        // Examples shown to users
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


        // Constraints
        constraints: [
            {
                type: String
            }
        ],


        // Starter code
        starterCode: {
            type: String,
            default: ""
        },


        // ==========================================
        // TEST CASES
        // ==========================================

        testCases: {
            type: [testCaseSchema],
            default: []
        },


        // ==========================================
        // EXECUTION SETTINGS
        // ==========================================

        timeLimit: {
            type: Number,
            default: 2
        },

        memoryLimit: {
            type: Number,
            default: 256
        },


        // ==========================================
        // SUPPORTED LANGUAGES
        // ==========================================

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


module.exports = mongoose.model(
    "Problem",
    problemSchema
);