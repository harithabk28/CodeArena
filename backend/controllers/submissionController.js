
const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const ContestProblem = require("../models/ContestProblem");
const Contest = require("../models/Contest");
const { runJavaCode } = require("../services/judgeService");

// ==========================================
// NORMALIZE OUTPUT
// ==========================================

const normalizeOutput = (output) => {
    return String(output || "").replace(/\s+/g, "").trim();
};

// ==========================================
// PREPARE INPUT FOR REGULAR TWO SUM
// ==========================================

const prepareInput = (problem, input) => {
    if (
        problem.title &&
        problem.title.toLowerCase() === "two sum"
    ) {
        try {
            const lines = input.trim().split("\n");

            const nums = JSON.parse(lines[0]);
            const target = Number(lines[1]);

            return `${nums.length}\n${nums.join(" ")}\n${target}`;
        } catch (error) {
            return input;
        }
    }

    return input;
};

// ==========================================
// CREATE SUBMISSION
// ==========================================

const createSubmission = async (req, res) => {
    try {
        const {
            problemId,
            contestProblemId,
            contestId,
            language,
            code
        } = req.body;

        // Check required fields
        if (!language || !code) {
            return res.status(400).json({
                message: "Language and code are required"
            });
        }

        if (language.toLowerCase() !== "java") {
            return res.status(400).json({
                message: "Only Java is currently supported"
            });
        }

        let selectedProblem;
        let submissionData = {
            user: req.user.userId,
            language,
            code
        };

        // ==========================================
        // REGULAR PROBLEM SUBMISSION
        // ==========================================

        if (problemId && !contestProblemId) {
            selectedProblem = await Problem.findById(problemId);

            if (!selectedProblem) {
                return res.status(404).json({
                    message: "Problem not found"
                });
            }

            submissionData.problem = selectedProblem._id;
        }

        // ==========================================
        // CONTEST PROBLEM SUBMISSION
        // ==========================================

        else if (contestProblemId && contestId) {
            const contest = await Contest.findOne({
                _id: contestId,
                isPublished: true
            });

            if (!contest) {
                return res.status(404).json({
                    message: "Contest not found"
                });
            }

            // Check whether this problem belongs to the contest
            const belongsToContest = contest.problems.some(
                (id) => id.toString() === contestProblemId
            );

            if (!belongsToContest) {
                return res.status(400).json({
                    message: "This problem does not belong to the contest"
                });
            }

            selectedProblem = await ContestProblem.findById(
                contestProblemId
            );

            if (!selectedProblem) {
                return res.status(404).json({
                    message: "Contest problem not found"
                });
            }

            submissionData.contestProblem = selectedProblem._id;
            submissionData.contest = contest._id;
        }

        else {
            return res.status(400).json({
                message: "Provide either problemId or contestProblemId with contestId"
            });
        }

        // ==========================================
        // CHECK TEST CASES
        // ==========================================

        if (
            !selectedProblem.testCases ||
            selectedProblem.testCases.length === 0
        ) {
            return res.status(400).json({
                message: "No test cases available for this problem"
            });
        }

        // ==========================================
        // CREATE SUBMISSION RECORD
        // ==========================================

        const submission = await Submission.create(submissionData);

        let passed = 0;
        let finalStatus = "Accepted";
        let errorMessage = "";

        const startTime = Date.now();

        // ==========================================
        // EXECUTE ALL TEST CASES
        // ==========================================

        for (const testCase of selectedProblem.testCases) {

            let input = testCase.input;

            // Keep existing Two Sum input handling
            if (problemId && !contestProblemId) {
                input = prepareInput(selectedProblem, input);
            }

            const result = await runJavaCode(
                code,
                input,
                5000
            );

            // Compilation error
            if (result.status === "Compilation Error") {
                finalStatus = "Compilation Error";
                errorMessage = result.error;
                break;
            }

            // Runtime error
            if (result.status === "Runtime Error") {
                finalStatus = "Runtime Error";
                errorMessage = result.error;
                break;
            }

            // Time limit exceeded
            if (result.status === "Time Limit Exceeded") {
                finalStatus = "Time Limit Exceeded";
                errorMessage = result.error;
                break;
            }

            // Compare actual and expected output
            const actualOutput = normalizeOutput(result.output);
            const expectedOutput = normalizeOutput(
                testCase.expectedOutput
            );

            if (actualOutput === expectedOutput) {
                passed++;
            } else {
                finalStatus = "Wrong Answer";
                break;
            }
        }

        const executionTime = Date.now() - startTime;

        // ==========================================
        // UPDATE SUBMISSION
        // ==========================================

        submission.status = finalStatus;
        submission.testCasesPassed = passed;
        submission.totalTestCases = selectedProblem.testCases.length;
        submission.errorMessage = errorMessage;
        submission.executionTime = executionTime;

        await submission.save();

        return res.status(201).json({
            message: "Submission evaluated successfully",
            submission
        });

    } catch (error) {
        console.error("Submission Error:", error);

        return res.status(500).json({
            message: "Submission failed",
            error: error.message
        });
    }
};

// ==========================================
// RUN CODE WITH CUSTOM INPUT
// ==========================================

const runCode = async (req, res) => {
    try {
        const { code, input } = req.body;

        if (!code) {
            return res.status(400).json({
                message: "Code is required"
            });
        }

        const result = await runJavaCode(
            code,
            input || "",
            5000
        );

        return res.status(200).json(result);

    } catch (error) {
        console.error("Run Code Error:", error);

        return res.status(500).json({
            message: "Code execution failed",
            error: error.message
        });
    }
};

// ==========================================
// GET MY SUBMISSIONS
// ==========================================

const getMySubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({
            user: req.user.userId
        })
            .populate("problem", "title difficulty")
            .populate("contestProblem", "title difficulty")
            .populate("contest", "title")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: submissions.length,
            submissions
        });

    } catch (error) {
        console.error("Get Submissions Error:", error);

        return res.status(500).json({
            message: "Unable to fetch submissions",
            error: error.message
        });
    }
};

module.exports = {
    createSubmission,
    runCode,
    getMySubmissions
};
