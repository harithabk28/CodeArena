const Problem = require("../models/Problem");


// CREATE PROBLEM
const createProblem = async (req, res) => {

    try {

        const {
            title,
            description,
            difficulty,
            topics,
            examples,
            constraints,
            starterCode
        } = req.body;

        // Check required fields
        if (!title || !description || !difficulty) {
            return res.status(400).json({
                message: "Title, description and difficulty are required"
            });
        }

        // Create problem
        const problem = await Problem.create({
            title,
            description,
            difficulty,
            topics,
            examples,
            constraints,
            starterCode
        });

        res.status(201).json({
            message: "Problem created successfully",
            problem
        });

    } catch (error) {

        console.error("Create problem error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// GET ALL PROBLEMS
const getProblems = async (req, res) => {

    try {

        const problems = await Problem.find()
            .select(
                "title difficulty topics"
            );

        res.status(200).json({
            count: problems.length,
            problems
        });

    } catch (error) {

        console.error("Get problems error:", error);

        res.status(500).json({
            message: "Server error"
        });
    }
};


// ==========================================
// GET SINGLE PROBLEM
// ==========================================

const getProblemById = async (req, res) => {

    try {

        const problem = await Problem.findById(
            req.params.id
        );

        if (!problem) {

            return res.status(404).json({
                message: "Problem not found"
            });

        }


        // ==========================================
        // ONLY SEND PUBLIC TEST CASES
        // ==========================================

        const visibleTestCases = problem.testCases
            .filter(testCase => testCase.hidden === false)
            .map(testCase => ({
                input: testCase.input,
                expectedOutput: testCase.expectedOutput
            }));


        // ==========================================
        // SEND PUBLIC PROBLEM DATA
        // ==========================================

        res.status(200).json({

            problem: {

                id: problem._id,

                title: problem.title,

                description: problem.description,

                difficulty: problem.difficulty,

                topics: problem.topics,

                examples: problem.examples,

                constraints: problem.constraints,

                starterCode: problem.starterCode,

                testCases: visibleTestCases,

                timeLimit: problem.timeLimit,

                memoryLimit: problem.memoryLimit,

                supportedLanguages:
                    problem.supportedLanguages

            }

        });

    } catch (error) {

        console.error(
            "Get problem error:",
            error
        );

        res.status(500).json({
            message: "Server error"
        });

    }

};


module.exports = {
    createProblem,
    getProblems,
    getProblemById
};