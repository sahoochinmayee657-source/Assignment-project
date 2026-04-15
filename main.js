function checkAuth() {
    if (!localStorage.getItem("isLoggedIn")) {
        window.location.href = "index.html";
    } else {
        let user = JSON.parse(localStorage.getItem("user"));
        document.getElementById("userData").innerText =
            "Hello, " + user.name + " (" + user.email + ")";
    }
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}