const mongoose = require("mongoose");
require("dotenv").config();

const Problem = require("../models/Problem");


// ============================================
// PROBLEM DATA
// ============================================

const problems = [

    // ========================================
    // 1. TWO SUM
    // ========================================

    {
        title: "Two Sum",

        description:
            "Given an array of integers nums and an integer target, return the indices of the two numbers such that they add up to target.",

        difficulty: "Easy",

        topics: [
            "Array",
            "Hash Table"
        ],

        examples: [
            {
                input: "nums = [2,7,11,15], target = 9",

                output: "[0,1]",

                explanation:
                    "nums[0] + nums[1] = 2 + 7 = 9"
            }
        ],

        constraints: [
            "2 <= nums.length <= 10000",
            "Only one valid answer exists"
        ],

        starterCode: `class Solution {
    public int[] twoSum(int[] nums, int target) {

    }
}`,

        testCases: [
            {
                input: "[2,7,11,15]\n9",
                expectedOutput: "[0,1]",
                hidden: false
            },

            {
                input: "[3,2,4]\n6",
                expectedOutput: "[1,2]",
                hidden: true
            },

            {
                input: "[3,3]\n6",
                expectedOutput: "[0,1]",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 2. REVERSE STRING
    // ========================================

    {
        title: "Reverse String",

        description:
            "Write a function that reverses a string. The input string is given as an array of characters.",

        difficulty: "Easy",

        topics: [
            "String",
            "Two Pointers"
        ],

        examples: [
            {
                input: '["h","e","l","l","o"]',

                output: '["o","l","l","e","h"]',

                explanation:
                    "The characters are reversed."
            }
        ],

        constraints: [
            "1 <= s.length <= 100000",
            "s[i] is a printable ASCII character"
        ],

        starterCode: `class Solution {
    public void reverseString(char[] s) {

    }
}`,

        testCases: [
            {
                input: "hello",
                expectedOutput: "olleh",
                hidden: false
            },

            {
                input: "abcd",
                expectedOutput: "dcba",
                hidden: true
            },

            {
                input: "a",
                expectedOutput: "a",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 3. VALID PALINDROME
    // ========================================

    {
        title: "Valid Palindrome",

        description:
            "Given a string, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases.",

        difficulty: "Easy",

        topics: [
            "String",
            "Two Pointers"
        ],

        examples: [
            {
                input: "A man, a plan, a canal: Panama",

                output: "true",

                explanation:
                    "After removing non-alphanumeric characters and ignoring case, the string is a palindrome."
            }
        ],

        constraints: [
            "1 <= s.length <= 200000"
        ],

        starterCode: `class Solution {
    public boolean isPalindrome(String s) {

    }
}`,

        testCases: [
            {
                input: "A man, a plan, a canal: Panama",
                expectedOutput: "true",
                hidden: false
            },

            {
                input: "race a car",
                expectedOutput: "false",
                hidden: true
            },

            {
                input: " ",
                expectedOutput: "true",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 4. MAXIMUM SUBARRAY
    // ========================================

    {
        title: "Maximum Subarray",

        description:
            "Given an integer array nums, find the subarray with the largest sum and return its sum.",

        difficulty: "Medium",

        topics: [
            "Array",
            "Dynamic Programming"
        ],

        examples: [
            {
                input: "[-2,1,-3,4,-1,2,1,-5,4]",

                output: "6",

                explanation:
                    "The subarray [4,-1,2,1] has the largest sum."
            }
        ],

        constraints: [
            "1 <= nums.length <= 100000",
            "-10000 <= nums[i] <= 10000"
        ],

        starterCode: `class Solution {
    public int maxSubArray(int[] nums) {

    }
}`,

        testCases: [
            {
                input: "[-2,1,-3,4,-1,2,1,-5,4]",
                expectedOutput: "6",
                hidden: false
            },

            {
                input: "[1]",
                expectedOutput: "1",
                hidden: true
            },

            {
                input: "[-5,-2,-8]",
                expectedOutput: "-2",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 5. BEST TIME TO BUY AND SELL STOCK
    // ========================================

    {
        title: "Best Time to Buy and Sell Stock",

        description:
            "Given an array prices where prices[i] is the price of a stock on the ith day, find the maximum profit you can achieve by buying on one day and selling on another later day.",

        difficulty: "Easy",

        topics: [
            "Array",
            "Greedy"
        ],

        examples: [
            {
                input: "[7,1,5,3,6,4]",

                output: "5",

                explanation:
                    "Buy at 1 and sell at 6."
            }
        ],

        constraints: [
            "1 <= prices.length <= 100000",
            "0 <= prices[i] <= 100000"
        ],

        starterCode: `class Solution {
    public int maxProfit(int[] prices) {

    }
}`,

        testCases: [
            {
                input: "[7,1,5,3,6,4]",
                expectedOutput: "5",
                hidden: false
            },

            {
                input: "[7,6,4,3,1]",
                expectedOutput: "0",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 6. BINARY SEARCH
    // ========================================

    {
        title: "Binary Search",

        description:
            "Given a sorted array of integers nums and an integer target, return the index of target if it exists. Otherwise return -1.",

        difficulty: "Easy",

        topics: [
            "Array",
            "Binary Search"
        ],

        examples: [
            {
                input: "nums = [-1,0,3,5,9,12], target = 9",

                output: "4",

                explanation:
                    "The target 9 is present at index 4."
            }
        ],

        constraints: [
            "1 <= nums.length <= 100000",
            "All values in nums are unique"
        ],

        starterCode: `class Solution {
    public int search(int[] nums, int target) {

    }
}`,

        testCases: [
            {
                input: "[-1,0,3,5,9,12]\n9",
                expectedOutput: "4",
                hidden: false
            },

            {
                input: "[-1,0,3,5,9,12]\n2",
                expectedOutput: "-1",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 7. VALID PARENTHESES
    // ========================================

    {
        title: "Valid Parentheses",

        description:
            "Given a string containing parentheses, determine if the input string is valid.",

        difficulty: "Easy",

        topics: [
            "String",
            "Stack"
        ],

        examples: [
            {
                input: "()[]{}",

                output: "true",

                explanation:
                    "Every opening bracket has a matching closing bracket."
            }
        ],

        constraints: [
            "1 <= s.length <= 10000"
        ],

        starterCode: `class Solution {
    public boolean isValid(String s) {

    }
}`,

        testCases: [
            {
                input: "()[]{}",
                expectedOutput: "true",
                hidden: false
            },

            {
                input: "(]",
                expectedOutput: "false",
                hidden: true
            },

            {
                input: "([{}])",
                expectedOutput: "true",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 8. CLIMBING STAIRS
    // ========================================

    {
        title: "Climbing Stairs",

        description:
            "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb either 1 or 2 steps. Return the number of distinct ways to reach the top.",

        difficulty: "Easy",

        topics: [
            "Dynamic Programming",
            "Math"
        ],

        examples: [
            {
                input: "5",

                output: "8",

                explanation:
                    "There are 8 distinct ways to reach the fifth step."
            }
        ],

        constraints: [
            "1 <= n <= 45"
        ],

        starterCode: `class Solution {
    public int climbStairs(int n) {

    }
}`,

        testCases: [
            {
                input: "2",
                expectedOutput: "2",
                hidden: false
            },

            {
                input: "3",
                expectedOutput: "3",
                hidden: true
            },

            {
                input: "5",
                expectedOutput: "8",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 9. MAJORITY ELEMENT
    // ========================================

    {
        title: "Majority Element",

        description:
            "Given an array nums of size n, return the majority element. The majority element appears more than n/2 times.",

        difficulty: "Easy",

        topics: [
            "Array",
            "Hash Table",
            "Voting Algorithm"
        ],

        examples: [
            {
                input: "[2,2,1,1,1,2,2]",

                output: "2",

                explanation:
                    "2 appears more than half of the array."
            }
        ],

        constraints: [
            "1 <= nums.length <= 50000"
        ],

        starterCode: `class Solution {
    public int majorityElement(int[] nums) {

    }
}`,

        testCases: [
            {
                input: "[3,2,3]",
                expectedOutput: "3",
                hidden: false
            },

            {
                input: "[2,2,1,1,1,2,2]",
                expectedOutput: "2",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    },


    // ========================================
    // 10. CONTAINS DUPLICATE
    // ========================================

    {
        title: "Contains Duplicate",

        description:
            "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",

        difficulty: "Easy",

        topics: [
            "Array",
            "Hash Table"
        ],

        examples: [
            {
                input: "[1,2,3,1]",

                output: "true",

                explanation:
                    "The value 1 appears twice."
            }
        ],

        constraints: [
            "1 <= nums.length <= 100000"
        ],

        starterCode: `class Solution {
    public boolean containsDuplicate(int[] nums) {

    }
}`,

        testCases: [
            {
                input: "[1,2,3,1]",
                expectedOutput: "true",
                hidden: false
            },

            {
                input: "[1,2,3,4]",
                expectedOutput: "false",
                hidden: true
            },

            {
                input: "[1,1]",
                expectedOutput: "true",
                hidden: true
            }
        ],

        timeLimit: 2,

        memoryLimit: 256,

        supportedLanguages: [
            "java",
            "python",
            "cpp"
        ]
    }

];


// ============================================
// INSERT INTO DATABASE
// ============================================

const seedDatabase = async () => {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");


        // Remove existing problems
        await Problem.deleteMany({});

        console.log("Existing problems deleted");


        // Insert problems
        const insertedProblems =
            await Problem.insertMany(problems);


        console.log(
            `${insertedProblems.length} problems inserted successfully`
        );


        process.exit(0);

    } catch (error) {

        console.error(
            "Error seeding problems:",
            error
        );

        process.exit(1);
    }
};


seedDatabase();