
const mongoose = require("mongoose");

// ==========================================
// PARTICIPANT SCHEMA
// ==========================================

const participantSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        joinedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        _id: false
    }
);


// ==========================================
// CONTEST SCHEMA
// ==========================================

const contestSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        startTime: {
            type: Date,
            required: true
        },

        endTime: {
            type: Date,
            required: true
        },

        // Contest-specific problems
        problems: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "ContestProblem"
            }
        ],

        // Users who joined the contest
        participants: {
            type: [participantSchema],
            default: []
        },

        // Admin who created the contest
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Contest visibility
        isPublished: {
            type: Boolean,
            default: false
        }
    },

    {
        timestamps: true
    }
);


// ==========================================
// VALIDATE CONTEST DATES
// ==========================================

contestSchema.pre("validate", function () {

    if (
        this.startTime &&
        this.endTime &&
        this.startTime >= this.endTime
    ) {
        this.invalidate(
            "endTime",
            "End time must be after start time"
        );
    }

});


// ==========================================
// EXPORT
// ==========================================

module.exports = mongoose.model(
    "Contest",
    contestSchema
);
