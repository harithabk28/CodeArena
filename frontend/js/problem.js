// ==========================================
// GET PROBLEM ID FROM URL
// ==========================================

const urlParams = new URLSearchParams(window.location.search);
const problemId = urlParams.get("id");

// ==========================================
// HTML ELEMENTS
// ==========================================

const titleElement = document.getElementById("problem-title");
const difficultyElement = document.getElementById("problem-difficulty");
const descriptionElement = document.getElementById("problem-description");
const examplesElement = document.getElementById("problem-examples");
const constraintsElement = document.getElementById("problem-constraints");
const codeEditor = document.getElementById("code-editor");

const customInput = document.getElementById("custom-input");

const submitButton = document.getElementById("submit-btn");
const runButton = document.getElementById("run-btn");
const resultElement = document.getElementById("result");

// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text ?? "";
    return div.innerHTML;
}

// ==========================================
// VALIDATE PROBLEM ID
// ==========================================

if (
    !problemId ||
    problemId === "null" ||
    problemId === "undefined"
) {
    if (resultElement) {
        resultElement.innerHTML = `
            <p style="color: red;">
                Invalid problem ID. Please return to the problems page.
            </p>
        `;
    }

    throw new Error("Problem ID is missing from the URL.");
}

// ==========================================
// LOAD PROBLEM
// ==========================================

async function loadProblem() {
    try {
        const response = await fetch(
            `http://localhost:5000/api/problems/${problemId}`
        );

        const data = await response.json();

        console.log("Problem API response:", data);

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to load problem."
            );
        }

        // Supports both response formats:
        // { title: "...", difficulty: "Easy" }
        // { problem: { title: "...", difficulty: "Easy" } }

        const problem = data.problem || data;

        // ==========================================
        // DISPLAY BASIC PROBLEM DETAILS
        // ==========================================

        titleElement.textContent =
            problem.title || "Untitled Problem";

        difficultyElement.textContent =
            `Difficulty: ${problem.difficulty || "Not specified"}`;

        descriptionElement.textContent =
            problem.description || "No description available.";

        // ==========================================
        // DISPLAY EXAMPLES
        // ==========================================

        examplesElement.innerHTML = "";

        if (
            Array.isArray(problem.examples) &&
            problem.examples.length > 0
        ) {
            problem.examples.forEach((example, index) => {
                const exampleDiv = document.createElement("div");

                exampleDiv.style.marginBottom = "15px";

                const heading = document.createElement("h4");
                heading.textContent = `Example ${index + 1}`;

                const inputParagraph = document.createElement("p");

                inputParagraph.innerHTML =
                    `<strong>Input:</strong> ${
                        escapeHtml(example.input)
                    }`;

                const outputParagraph = document.createElement("p");

                outputParagraph.innerHTML =
                    `<strong>Output:</strong> ${
                        escapeHtml(
                            example.output ?? example.expectedOutput
                        )
                    }`;

                exampleDiv.appendChild(heading);
                exampleDiv.appendChild(inputParagraph);
                exampleDiv.appendChild(outputParagraph);

                examplesElement.appendChild(exampleDiv);
            });
        } else {
            examplesElement.textContent = "No examples available.";
        }

        // ==========================================
        // DISPLAY CONSTRAINTS
        // ==========================================

        constraintsElement.innerHTML = "";

        if (
            Array.isArray(problem.constraints) &&
            problem.constraints.length > 0
        ) {
            problem.constraints.forEach((constraint) => {
                const listItem = document.createElement("li");

                listItem.textContent = constraint;

                constraintsElement.appendChild(listItem);
            });
        } else if (problem.constraints) {
            const listItem = document.createElement("li");

            listItem.textContent = problem.constraints;

            constraintsElement.appendChild(listItem);
        } else {
            const listItem = document.createElement("li");

            listItem.textContent = "No constraints available.";

            constraintsElement.appendChild(listItem);
        }

        // ==========================================
        // LOAD STARTER CODE
        // ==========================================

        if (codeEditor) {
            codeEditor.value =
                problem.starterCode ||
                problem.startCode ||
                "";
        }

    } catch (error) {
        console.error("LOAD PROBLEM ERROR:", error);

        if (resultElement) {
            resultElement.innerHTML = `
                <div style="
                    margin-top: 20px;
                    padding: 15px;
                    border: 1px solid red;
                    border-radius: 8px;
                    color: red;
                ">
                    <strong>Problem Loading Error:</strong>
                    <p>${escapeHtml(error.message)}</p>
                </div>
            `;
        }
    }
}

// ==========================================
// DISPLAY SUBMISSION RESULT
// ==========================================

function displaySubmissionResult(submission) {
    if (!resultElement) {
        return;
    }

    if (!submission) {
        resultElement.innerHTML = `
            <p style="color: red;">
                No submission result received from the server.
            </p>
        `;

        return;
    }

    const status = submission.status || "Unknown";

    const passed = submission.testCasesPassed ?? 0;
    const total = submission.totalTestCases ?? 0;

    const errorMessage = submission.errorMessage || "";

    let statusColor = "#333";
    let statusIcon = "ℹ️";

    if (status === "Accepted") {
        statusColor = "green";
        statusIcon = "✅";
    } else if (status === "Wrong Answer") {
        statusColor = "red";
        statusIcon = "❌";
    } else if (status === "Compilation Error") {
        statusColor = "orange";
        statusIcon = "⚠️";
    } else if (status === "Runtime Error") {
        statusColor = "red";
        statusIcon = "💥";
    } else if (status === "Time Limit Exceeded") {
        statusColor = "purple";
        statusIcon = "⏱️";
    }

    resultElement.innerHTML = `
        <div style="
            margin-top: 20px;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 10px;
            background-color: #f8f9fa;
        ">

            <h2 style="color: ${statusColor};">
                ${statusIcon} ${escapeHtml(status)}
            </h2>

            <p>
                <strong>Test Cases Passed:</strong>
                ${passed} / ${total}
            </p>

            ${
                errorMessage
                    ? `
                        <div style="
                            margin-top: 15px;
                            padding: 12px;
                            background-color: #fff3cd;
                            border-radius: 6px;
                        ">
                            <strong>Details:</strong>

                            <pre style="
                                white-space: pre-wrap;
                                word-wrap: break-word;
                            ">${escapeHtml(errorMessage)}</pre>
                        </div>
                    `
                    : status === "Accepted"
                        ? `
                            <p style="color: green;">
                                All test cases passed successfully!
                            </p>
                        `
                        : ""
            }

        </div>
    `;
}

// ==========================================
// SUBMIT CODE
// ==========================================

if (submitButton) {
    submitButton.addEventListener("click", async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login before submitting code.");

            window.location.href = "login.html";

            return;
        }

        if (!codeEditor || !codeEditor.value.trim()) {
            alert("Please write some code first.");

            return;
        }

        const code = codeEditor.value;

        submitButton.disabled = true;
        submitButton.textContent = "Evaluating...";

        resultElement.innerHTML = `
            <p>⏳ Your code is being evaluated...</p>
        `;

        try {
            const response = await fetch(
                "http://localhost:5000/api/submissions",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },

                    body: JSON.stringify({
                        problemId: problemId,
                        language: "java",
                        code: code
                    })
                }
            );

            const data = await response.json();

            console.log("Submission API response:", data);

            if (!response.ok) {
                throw new Error(
                    data.message || "Submission failed."
                );
            }

            displaySubmissionResult(data);

        } catch (error) {
            console.error("SUBMISSION ERROR:", error);

            resultElement.innerHTML = `
                <div style="
                    margin-top: 20px;
                    padding: 15px;
                    border: 1px solid red;
                    border-radius: 8px;
                    color: red;
                ">
                    <strong>Submission Error:</strong>
                    <p>${escapeHtml(error.message)}</p>
                </div>
            `;

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Submit Code";
        }
    });
}

// ==========================================
// RUN CODE WITH CUSTOM INPUT
// ==========================================

if (runButton) {
    runButton.addEventListener("click", async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login before running code.");

            window.location.href = "login.html";

            return;
        }

        if (!codeEditor || !codeEditor.value.trim()) {
            alert("Please write some code first.");

            return;
        }

        const code = codeEditor.value;

        const input = customInput
            ? customInput.value
            : "";

        runButton.disabled = true;
        runButton.textContent = "Running...";

        resultElement.innerHTML = `
            <p>⏳ Your code is running...</p>
        `;

        try {
            const response = await fetch(
                "http://localhost:5000/api/submissions/run",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },

                    body: JSON.stringify({
                        code: code,
                        input: input
                    })
                }
            );

            const data = await response.json();

            console.log("Run Code API response:", data);

            if (!response.ok) {
                throw new Error(
                    data.message || "Code execution failed."
                );
            }

           const result = data;

if (!result || !result.status) {
    throw new Error("Invalid execution response from server.");
}

            if (result.status === "Success") {
                resultElement.innerHTML = `
                    <div style="
                        margin-top: 20px;
                        padding: 20px;
                        border: 1px solid green;
                        border-radius: 10px;
                        background-color: #f0fff0;
                    ">
                        <h2 style="color: green;">
                            ✅ Output
                        </h2>

                        <pre style="
                            white-space: pre-wrap;
                            word-wrap: break-word;
                        ">${escapeHtml(result.output)}</pre>
                    </div>
                `;
            } else {
                resultElement.innerHTML = `
                    <div style="
                        margin-top: 20px;
                        padding: 20px;
                        border: 1px solid red;
                        border-radius: 10px;
                        background-color: #fff0f0;
                    ">
                        <h2 style="color: red;">
                            ❌ ${escapeHtml(result.status)}
                        </h2>

                        <pre style="
                            white-space: pre-wrap;
                            word-wrap: break-word;
                        ">${escapeHtml(result.error)}</pre>
                    </div>
                `;
            }

        } catch (error) {
            console.error("RUN CODE ERROR:", error);

            resultElement.innerHTML = `
                <div style="
                    margin-top: 20px;
                    padding: 15px;
                    border: 1px solid red;
                    border-radius: 8px;
                    color: red;
                ">
                    <strong>Run Code Error:</strong>
                    <p>${escapeHtml(error.message)}</p>
                </div>
            `;

        } finally {
            runButton.disabled = false;
            runButton.textContent = "Run Code";
        }
    });
}

// ==========================================
// INITIALIZE
// ==========================================

loadProblem();