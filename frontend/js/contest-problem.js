
console.log("Contest Problem JS Loaded");

// ==========================================
// CONFIGURATION
// ==========================================

const API_URL = "http://localhost:5000/api";
const CONTEST_API = `${API_URL}/contests`;
const SUBMISSION_API = `${API_URL}/submissions`;

const problemTitle = document.getElementById("problem-title");
const problemDifficulty = document.getElementById("problem-difficulty");
const problemDescription = document.getElementById("problem-description");
const problemExamples = document.getElementById("problem-examples");
const problemConstraints = document.getElementById("problem-constraints");

const codeEditor = document.getElementById("code-editor");
const customInput = document.getElementById("custom-input");
const languageSelect = document.getElementById("language");

const runButton = document.getElementById("run-btn");
const submitButton = document.getElementById("submit-btn");
const resultBox = document.getElementById("result");

const backToContest = document.getElementById("backToContest");

// ==========================================
// GET IDS FROM URL
// ==========================================

const urlParams = new URLSearchParams(window.location.search);

const contestId = urlParams.get("contestId");
const contestProblemId = urlParams.get("problemId");

console.log("Contest ID:", contestId);
console.log("Contest Problem ID:", contestProblemId);

// ==========================================
// AUTHENTICATION
// ==========================================

function getToken() {
    return localStorage.getItem("token");
}

// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// ==========================================
// BACK TO CONTEST
// ==========================================

if (contestId) {
    backToContest.href =
        `contest-details.html?id=${encodeURIComponent(contestId)}`;
}

// ==========================================
// FETCH CONTEST PROBLEM
// ==========================================

async function fetchContestProblem() {

    if (!contestId || !contestProblemId) {
        problemTitle.textContent = "Invalid Problem";
        problemDescription.textContent =
            "Contest ID or problem ID is missing.";
        return;
    }

    try {

        const response = await fetch(
            `${CONTEST_API}/${encodeURIComponent(contestId)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to load contest");
        }

        const contest = data.contest || data;

        const problem = (contest.problems || []).find(
            item => String(item._id) === String(contestProblemId)
        );

        if (!problem) {
            throw new Error("Problem not found in this contest");
        }

        console.log("Contest Problem:", problem);

        displayProblem(problem);

    } catch (error) {

        console.error("Problem Loading Error:", error);

        problemTitle.textContent = "Unable to Load Problem";
        problemDescription.textContent = error.message;
    }
}

// ==========================================
// DISPLAY PROBLEM DETAILS
// ==========================================

function displayProblem(problem) {

    problemTitle.textContent = problem.title || "Untitled Problem";

    problemDifficulty.textContent =
        problem.difficulty || "Not specified";

    // Description
    problemDescription.innerHTML = `
        <h2>Problem Description</h2>
        <p>${escapeHTML(problem.description || "No description available.")}</p>
    `;

    // Examples
    problemExamples.innerHTML = `
        <h2>Examples</h2>
    `;

    if (problem.examples && problem.examples.length > 0) {

        problem.examples.forEach((example, index) => {

            const exampleCard = document.createElement("div");

            exampleCard.className = "example-card";

            exampleCard.innerHTML = `
                <strong>Example ${index + 1}</strong>

                <p><strong>Input:</strong></p>
                <pre>${escapeHTML(example.input)}</pre>

                <p><strong>Output:</strong></p>
                <pre>${escapeHTML(example.output)}</pre>

                ${
                    example.explanation
                        ? `<p><strong>Explanation:</strong> ${escapeHTML(example.explanation)}</p>`
                        : ""
                }
            `;

            problemExamples.appendChild(exampleCard);
        });

    } else {

        problemExamples.innerHTML +=
            "<p>No examples available.</p>";
    }

    // Constraints
    problemConstraints.innerHTML = `
        <h2>Constraints</h2>
    `;

    if (problem.constraints && problem.constraints.length > 0) {

        const list = document.createElement("ul");

        problem.constraints.forEach(constraint => {

            const item = document.createElement("li");
            item.textContent = constraint;
            list.appendChild(item);

        });

        problemConstraints.appendChild(list);

    } else {

        problemConstraints.innerHTML +=
            "<p>No constraints available.</p>";
    }

    // Starter Code
    if (problem.starterCode && problem.starterCode.trim()) {

        codeEditor.value = problem.starterCode;

    } else {

        codeEditor.value =
`import java.util.*;

public class Solution {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        // Write your solution here

        sc.close();
    }
}`;
    }
}

// ==========================================
// RUN CODE
// ==========================================

async function runCode() {

    const token = getToken();

    if (!token) {
        alert("Please login before running code.");
        window.location.href = "login.html";
        return;
    }

    const code = codeEditor.value;
    const input = customInput.value;

    if (!code.trim()) {
        alert("Please enter your Java code.");
        return;
    }

    try {

        runButton.disabled = true;
        runButton.textContent = "Running...";

        resultBox.textContent = "Executing your code...";

        const response = await fetch(`${SUBMISSION_API}/run`, {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                code,
                input
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Code execution failed");
        }

        resultBox.textContent =
            `Status: ${data.status || "Completed"}\n\n` +
            `Output:\n${data.output || ""}` +
            (data.error ? `\n\nError:\n${data.error}` : "");

    } catch (error) {

        console.error("Run Code Error:", error);

        resultBox.textContent = `Error: ${error.message}`;

    } finally {

        runButton.disabled = false;
        runButton.textContent = "Run Code";
    }
}

// ==========================================
// SUBMIT CODE
// ==========================================

async function submitCode() {

    const token = getToken();

    if (!token) {
        alert("Please login before submitting code.");
        window.location.href = "login.html";
        return;
    }

    const code = codeEditor.value;
    const language = languageSelect.value;

    if (!code.trim()) {
        alert("Please enter your Java code.");
        return;
    }

    try {

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        resultBox.textContent = "Evaluating test cases...";

        const response = await fetch(`${SUBMISSION_API}`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                contestId,
                contestProblemId,
                language,
                code
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Submission failed");
        }

        const submission = data.submission;

        resultBox.textContent =
            `Status: ${submission.status}\n\n` +
            `Test Cases Passed: ${submission.testCasesPassed}/${submission.totalTestCases}\n\n` +
            `Execution Time: ${submission.executionTime} ms` +
            (
                submission.errorMessage
                    ? `\n\nError:\n${submission.errorMessage}`
                    : ""
            );

    } catch (error) {

        console.error("Submit Code Error:", error);

        resultBox.textContent = `Error: ${error.message}`;

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Submit Code";
    }
}

// ==========================================
// BUTTON EVENTS
// ==========================================

runButton.addEventListener("click", runCode);

submitButton.addEventListener("click", submitCode);

// ==========================================
// LOAD PROBLEM
// ==========================================

fetchContestProblem();
