function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let error = document.getElementById("error");

    if (!name || !email || !password || !confirmPassword) {
        error.innerText = "All fields are required!";
        return;
    }

    if (password !== confirmPassword) {
        error.innerText = "Passwords do not match!";
        return;
    }

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup Successful!");
    window.location.href = "index.html";
}


function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    let storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        error.innerText = "No user found!";
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "home.html";
    } else {
        error.innerText = "Invalid credentials!";
    }
}