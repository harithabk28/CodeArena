const mongoose = require("mongoose");
const ContestProblem = require("./models/ContestProblem");

require("dotenv").config();


// ==========================================
// CONTEST PROBLEM DATA
// ==========================================

const contestProblems = [

    // ==========================================
    // 1. SUM OF DIGITS
    // ==========================================

    {
        title: "Sum of Digits",
        description:
            "Given a positive integer N, find the sum of all its digits.",

        difficulty: "Easy",

        topics: ["Math", "Number"],

        examples: [
            {
                input: "12345",
                output: "15",
                explanation: "1 + 2 + 3 + 4 + 5 = 15"
            },
            {
                input: "908",
                output: "17",
                explanation: "9 + 0 + 8 = 17"
            }
        ],

        constraints: [
            "1 <= N <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "12345",
                expectedOutput: "15",
                hidden: false
            },
            {
                input: "908",
                expectedOutput: "17",
                hidden: false
            },
            {
                input: "999999999",
                expectedOutput: "81",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 2. COUNT VOWELS
    // ==========================================

    {
        title: "Count Vowels",
        description:
            "Given a string, count the number of vowels in it. Consider a, e, i, o and u as vowels.",

        difficulty: "Easy",

        topics: ["String"],

        examples: [
            {
                input: "hello",
                output: "2",
                explanation: "The vowels are e and o."
            },
            {
                input: "programming",
                output: "3",
                explanation: "The vowels are o, a and i."
            }
        ],

        constraints: [
            "1 <= length of string <= 1000",
            "The string contains lowercase English letters."
        ],

        starterCode: "",

        testCases: [
            {
                input: "hello",
                expectedOutput: "2",
                hidden: false
            },
            {
                input: "programming",
                expectedOutput: "3",
                hidden: false
            },
            {
                input: "aeiou",
                expectedOutput: "5",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 3. SECOND LARGEST
    // ==========================================

    {
        title: "Second Largest Element",
        description:
            "Given an array of integers, find the second largest distinct element.",

        difficulty: "Easy",

        topics: ["Array"],

        examples: [
            {
                input: "5\n10 20 5 8 15",
                output: "15",
                explanation: "20 is the largest and 15 is the second largest."
            }
        ],

        constraints: [
            "2 <= N <= 100000",
            "-10^9 <= array[i] <= 10^9",
            "The array contains at least two distinct elements."
        ],

        starterCode: "",

        testCases: [
            {
                input: "5\n10 20 5 8 15",
                expectedOutput: "15",
                hidden: false
            },
            {
                input: "4\n100 50 20 10",
                expectedOutput: "50",
                hidden: false
            },
            {
                input: "6\n7 7 3 9 2 9",
                expectedOutput: "7",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 4. REVERSE WORD
    // ==========================================

    {
        title: "Reverse a Word",
        description:
            "Given a word, print the word in reverse order.",

        difficulty: "Easy",

        topics: ["String", "Two Pointers"],

        examples: [
            {
                input: "hello",
                output: "olleh",
                explanation: "The characters are printed from the last character to the first."
            }
        ],

        constraints: [
            "1 <= length of word <= 1000",
            "The word contains lowercase English letters."
        ],

        starterCode: "",

        testCases: [
            {
                input: "hello",
                expectedOutput: "olleh",
                hidden: false
            },
            {
                input: "coding",
                expectedOutput: "gnidoc",
                hidden: false
            },
            {
                input: "contest",
                expectedOutput: "tsetnoc",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 5. ARRAY ROTATION
    // ==========================================

    {
        title: "Rotate Array Right",
        description:
            "Given an array and an integer K, rotate the array to the right by K positions.",

        difficulty: "Medium",

        topics: ["Array", "Rotation"],

        examples: [
            {
                input: "5 2\n1 2 3 4 5",
                output: "4 5 1 2 3",
                explanation: "Rotating right by 2 positions gives 4 5 1 2 3."
            }
        ],

        constraints: [
            "1 <= N <= 100000",
            "0 <= K <= 100000",
            "-10^9 <= array[i] <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "5 2\n1 2 3 4 5",
                expectedOutput: "4 5 1 2 3",
                hidden: false
            },
            {
                input: "6 3\n10 20 30 40 50 60",
                expectedOutput: "40 50 60 10 20 30",
                hidden: false
            },
            {
                input: "4 6\n1 2 3 4",
                expectedOutput: "3 4 1 2",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 6. FREQUENCY OF ELEMENT
    // ==========================================

    {
        title: "Most Frequent Element",
        description:
            "Given an array of integers, find the element that occurs most frequently. If multiple elements have the same frequency, print the smallest one.",

        difficulty: "Medium",

        topics: ["Array", "Hash Table"],

        examples: [
            {
                input: "7\n1 2 2 3 3 3 2",
                output: "2",
                explanation: "Both 2 and 3 occur three times. Since 2 is smaller, print 2."
            }
        ],

        constraints: [
            "1 <= N <= 100000",
            "-10^9 <= array[i] <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "7\n1 2 2 3 3 3 2",
                expectedOutput: "2",
                hidden: false
            },
            {
                input: "5\n5 5 2 2 2",
                expectedOutput: "2",
                hidden: false
            },
            {
                input: "8\n10 20 20 30 30 30 20 40",
                expectedOutput: "20",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 7. LONGEST INCREASING SUBARRAY
    // ==========================================

    {
        title: "Longest Increasing Subarray",
        description:
            "Given an array, find the length of the longest contiguous subarray in which every element is strictly greater than the previous element.",

        difficulty: "Medium",

        topics: ["Array", "Sliding Window"],

        examples: [
            {
                input: "7\n1 2 3 2 3 4 5",
                output: "4",
                explanation: "The longest increasing subarray is 2 3 4 5."
            }
        ],

        constraints: [
            "1 <= N <= 100000",
            "-10^9 <= array[i] <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "7\n1 2 3 2 3 4 5",
                expectedOutput: "4",
                hidden: false
            },
            {
                input: "5\n5 4 3 2 1",
                expectedOutput: "1",
                hidden: false
            },
            {
                input: "8\n1 2 3 4 5 2 3 4",
                expectedOutput: "5",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 8. PALINDROME NUMBER
    // ==========================================

    {
        title: "Palindrome Number",
        description:
            "Given an integer N, determine whether it reads the same from left to right and right to left.",

        difficulty: "Easy",

        topics: ["Math", "Palindrome"],

        examples: [
            {
                input: "121",
                output: "YES",
                explanation: "121 is the same when reversed."
            },
            {
                input: "123",
                output: "NO",
                explanation: "123 becomes 321 when reversed."
            }
        ],

        constraints: [
            "0 <= N <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "121",
                expectedOutput: "YES",
                hidden: false
            },
            {
                input: "123",
                expectedOutput: "NO",
                hidden: false
            },
            {
                input: "1001",
                expectedOutput: "YES",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 9. PAIR WITH GIVEN SUM
    // ==========================================

    {
        title: "Pair With Given Sum",
        description:
            "Given an array and a target value, determine whether there exists a pair of different elements whose sum equals the target.",

        difficulty: "Medium",

        topics: ["Array", "Hash Table", "Two Pointers"],

        examples: [
            {
                input: "5 9\n2 7 11 15 3",
                output: "YES",
                explanation: "2 + 7 = 9."
            }
        ],

        constraints: [
            "2 <= N <= 100000",
            "-10^9 <= array[i] <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "5 9\n2 7 11 15 3",
                expectedOutput: "YES",
                hidden: false
            },
            {
                input: "4 20\n1 2 3 4",
                expectedOutput: "NO",
                hidden: false
            },
            {
                input: "6 10\n1 4 6 8 9 2",
                expectedOutput: "YES",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    },


    // ==========================================
    // 10. MAXIMUM DIFFERENCE
    // ==========================================

    {
        title: "Maximum Difference",
        description:
            "Given an array, find the maximum value of array[j] - array[i] such that j is greater than i.",

        difficulty: "Medium",

        topics: ["Array", "Greedy"],

        examples: [
            {
                input: "6\n7 1 5 3 6 4",
                output: "5",
                explanation: "The maximum difference is 6 - 1 = 5."
            }
        ],

        constraints: [
            "2 <= N <= 100000",
            "-10^9 <= array[i] <= 10^9"
        ],

        starterCode: "",

        testCases: [
            {
                input: "6\n7 1 5 3 6 4",
                expectedOutput: "5",
                hidden: false
            },
            {
                input: "5\n10 8 6 4 2",
                expectedOutput: "-2",
                hidden: false
            },
            {
                input: "7\n9 2 10 3 15 1 20",
                expectedOutput: "19",
                hidden: true
            }
        ],

        timeLimit: 2,
        memoryLimit: 256,

        supportedLanguages: ["java"]
    }
];


// ==========================================
// SEED DATABASE
// ==========================================

const seedContestProblems = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");


        // Remove old contest problems
        await ContestProblem.deleteMany({});

        console.log("Old contest problems removed");


        // Insert new contest problems
        const insertedProblems =
            await ContestProblem.insertMany(contestProblems);


        console.log(
            `${insertedProblems.length} contest problems inserted successfully`
        );


        insertedProblems.forEach((problem, index) => {

            console.log(
                `${index + 1}. ${problem.title} - ${problem.difficulty}`
            );

        });


        await mongoose.connection.close();

        console.log("Database connection closed");

    } catch (error) {

        console.error(
            "Error seeding contest problems:",
            error
        );

        process.exit(1);
    }
};


seedContestProblems();