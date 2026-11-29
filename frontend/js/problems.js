const problemsList = document.getElementById("problemsList");


// =====================================
// LOAD ALL PROBLEMS
// =====================================

async function loadProblems() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/problems"
        );

        const data = await response.json();

        console.log("Backend response:", data);

        problemsList.innerHTML = "";

        const problems = data.problems;

        problems.forEach(function(problem) {
            console.log("Current problem:", problem);
            console.log("Current problem ID:", problem._id);

            const problemCard = document.createElement("div");

            problemCard.className = "problem-card";

            problemCard.innerHTML = `
                <div class="problem-info">
                    <h2>${problem.title}</h2>
                    <p>Difficulty: ${problem.difficulty}</p>
                </div>

                <button class="solve-button">
                    Solve
                </button>
            `;

            const solveButton =
                problemCard.querySelector(".solve-button");

            solveButton.addEventListener("click", function() {
                console.log("Clicked problem ID:", problem._id);

                window.location.href =
                    "problem.html?id=" + problem._id;
            });

            problemsList.appendChild(problemCard);
        });

    } catch (error) {
        console.log("ERROR:", error);

        problemsList.innerText =
            "Cannot connect to server";
    }
}


// =====================================
// RUN FUNCTION
// =====================================

loadProblems();