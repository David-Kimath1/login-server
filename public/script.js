// CHECK SESSION ON HOME PAGE
window.onload = function () {
    if (document.getElementById("welcome")) {
        fetch("/session")
            .then(res => res.json())
            .then(data => {
                if (data.loggedIn) {
                    document.getElementById("welcome").innerText =
                        "Welcome, " + data.user + " 👋";
                } else {
                    window.location.href = "/login.html";
                }
            });
    }
};

// LOGIN FUNCTION
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            window.location.href = "/home.html";
        } else {
            document.getElementById("msg").innerText = data.message;
        }
    });
}

// LOGOUT
function logout() {
    fetch("/logout", { method: "POST" })
        .then(() => {
            window.location.href = "/login.html";
        });
}