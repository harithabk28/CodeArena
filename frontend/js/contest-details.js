
console.log("Contest Details JS Loaded");

// =====================================
// CONFIGURATION
// =====================================

const API_URL = "http://localhost:5000/api/contests";

const contestDetails = document.getElementById("contestDetails");
const problemList = document.getElementById("problemList");

// =====================================
// GET CONTEST ID FROM URL
// =====================================

const urlParams = new URLSearchParams(window.location.search);
const contestId = urlParams.get("id");

console.log("Contest ID:", contestId);

// =====================================
// FETCH CONTEST DETAILS
// =====================================

async function fetchContestDetails() {

    if (!contestId) {
        contestDetails.innerHTML = `
            <div class="details-card">
                <h1>Invalid Contest</h1>
                <p>Contest ID is missing from the URL.</p>
            </div>
        `;
        problemList.innerHTML = "";
        return;
    }

    try {

        contestDetails.innerHTML = "<p>Loading contest details...</p>";

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(contestId)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to fetch contest");
        }

        const contest = data.contest || data;

        console.log("Contest received:", contest);
        console.log("Contest problems:", contest.problems);

        displayContestDetails(contest);
        displayContestProblems(contest.problems || []);

    } catch (error) {

        console.error("Contest Details Error:", error);

        contestDetails.innerHTML = `
            <div class="details-card">
                <h1>Unable to Load Contest</h1>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;

        problemList.innerHTML = `
            <p>Contest problems could not be loaded.</p>
        `;
    }
}

// =====================================
// DISPLAY CONTEST DETAILS
// =====================================

function displayContestDetails(contest) {

    const startTime = new Date(contest.startTime);
    const endTime = new Date(contest.endTime);

    const totalProblems = Array.isArray(contest.problems)
        ? contest.problems.length
        : 0;

    contestDetails.innerHTML = `

        <div class="details-card">

            <h1>${escapeHTML(contest.title)}</h1>

            <p>
                ${escapeHTML(
                    contest.description || "No description available."
                )}
            </p>

            <div class="contest-info">

                <div class="info-card">
                    <h4>START TIME</h4>
                    <p>${escapeHTML(formatDate(startTime))}</p>
                </div>

                <div class="info-card">
                    <h4>END TIME</h4>
                    <p>${escapeHTML(formatDate(endTime))}</p>
                </div>

                <div class="info-card">
                    <h4>TOTAL PROBLEMS</h4>
                    <p>${totalProblems} Problems</p>
                </div>

            </div>

        </div>
    `;
}

// =====================================
// DISPLAY CONTEST PROBLEMS
// =====================================

function displayContestProblems(problems) {

    problemList.innerHTML = "";

    if (!Array.isArray(problems) || problems.length === 0) {

        problemList.innerHTML = `
            <p>No problems available for this contest.</p>
        `;

        return;
    }

    problems.forEach((problem, index) => {

        const card = document.createElement("div");

        card.className = "problem-card";

        const topics = Array.isArray(problem.topics)
            ? problem.topics.join(", ")
            : "Not specified";

        const difficulty = problem.difficulty || "Not specified";

        const difficultyClass = difficulty.toLowerCase();

        card.innerHTML = `

            <h3>
                ${index + 1}. ${escapeHTML(problem.title)}
            </h3>

            <span class="difficulty ${escapeHTML(difficultyClass)}">
                ${escapeHTML(difficulty)}
            </span>

            <p>
                <strong>Topics:</strong>
                ${escapeHTML(topics)}
            </p>

            <a
                class="solve-btn"
                href="contest-problem.html?contestId=${encodeURIComponent(contestId)}&problemId=${encodeURIComponent(problem._id)}"
            >
                Solve Problem &rarr;
            </a>

        `;

        problemList.appendChild(card);

    });
}

// =====================================
// FORMAT DATE
// =====================================

function formatDate(date) {

    if (isNaN(date.getTime())) {
        return "Not available";
    }

    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

// =====================================
// HTML ESCAPING
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[character]);

}

// =====================================
// LOAD CONTEST
// =====================================

fetchContestDetails();
