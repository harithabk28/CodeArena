
const API_URL = "http://localhost:5000/api/contests";

const contestList = document.getElementById("contestList");


// =====================================
// FETCH ALL PUBLISHED CONTESTS
// =====================================

async function fetchContests() {

    try {

        contestList.innerHTML = "<p>Loading contests...</p>";

        const response = await fetch(API_URL);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch contests");
        }

        if (!data.contests || data.contests.length === 0) {

            contestList.innerHTML = `
                <p>No contests are currently available.</p>
            `;

            return;
        }

        displayContests(data.contests);

    } catch (error) {

        console.error("Contest Error:", error);

        contestList.innerHTML = `
            <p>Unable to load contests. Please try again later.</p>
        `;
    }
}


// =====================================
// DISPLAY CONTESTS
// =====================================

function displayContests(contests) {

    contestList.innerHTML = "";

    contests.forEach(contest => {

        const card = document.createElement("div");

        card.className = "contest-card";

        const startTime = new Date(contest.startTime);
        const endTime = new Date(contest.endTime);

        const now = new Date();

        let status = "Upcoming";

        if (now >= endTime) {
            status = "Completed";
        } 
        else if (now >= startTime) {
            status = "Ongoing";
        }

        const startDateText = startTime.toLocaleString();
        const endDateText = endTime.toLocaleString();

        card.innerHTML = `

            <div class="contest-status">
                ${status}
            </div>

            <a href="contest-details.html?id=${encodeURIComponent(contest._id)}">
                <h3>${escapeHTML(contest.title)}</h3>
            </a>

            <p class="description">
                ${escapeHTML(contest.description || "No description available.")}
            </p>

            <div class="contest-details">

                <p>
                    <strong>Start:</strong>
                    ${startDateText}
                </p>

                <p>
                    <strong>End:</strong>
                    ${endDateText}
                </p>

                <p>
                    <strong>Problems:</strong>
                    ${Array.isArray(contest.problems) ? contest.problems.length : 0}
                </p>

            </div>

            <button class="join-btn">
                Join Contest
            </button>

        `;

        const joinButton = card.querySelector(".join-btn");

        if (status !== "Upcoming") {

            joinButton.disabled = true;

            joinButton.textContent =
                status === "Ongoing"
                    ? "Contest Started"
                    : "Contest Ended";

        } 
        else {

            joinButton.addEventListener("click", () => {
                joinContest(contest._id, joinButton);
            });

        }

        contestList.appendChild(card);

    });
}


// =====================================
// JOIN CONTEST
// =====================================

async function joinContest(contestId, button) {

    const token = localStorage.getItem("token");

    if (!token) {

        alert("Please login before joining a contest.");

        window.location.href = "login.html";

        return;
    }

    try {

        button.disabled = true;
        button.textContent = "Joining...";

        const response = await fetch(`${API_URL}/${contestId}/join`, {

            method: "POST",

            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to join contest");
        }

        alert(data.message);

        button.textContent = "Joined Successfully";

    } catch (error) {

        alert(error.message);

        button.disabled = false;
        button.textContent = "Join Contest";

    }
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
// LOAD CONTESTS
// =====================================

fetchContests();
