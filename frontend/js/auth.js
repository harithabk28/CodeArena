// =========================
// REGISTER
// =========================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const messageElement = document.getElementById("message");

        messageElement.innerText = "Registering...";

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name,
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            console.log("Register response:", data);

            messageElement.innerText =
                data.message || "Registration failed.";

            if (response.ok) {
                setTimeout(function() {
                    window.location.href = "login.html";
                }, 1000);
            }

        } catch (error) {
            console.log("Register error:", error);

            messageElement.innerText =
                "Cannot connect to server.";
        }
    });
}


// =========================
// LOGIN
// =========================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();
        const messageElement = document.getElementById("message");

        messageElement.innerText = "Logging in...";

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            console.log("Login response:", data);

            if (!response.ok) {
                messageElement.innerText =
                    data.message || "Login failed.";

                return;
            }

            // Save token and user details
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            messageElement.innerText =
                "Login successful!";

            setTimeout(function() {
                window.location.href = "problems.html";
            }, 1000);

        } catch (error) {
            console.log("Login error:", error);

            messageElement.innerText =
                "Cannot connect to server.";
        }
    });
}