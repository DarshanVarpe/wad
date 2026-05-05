function register() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let dob = document.getElementById("dob").value;
    let city = document.getElementById("city").value;
    let address = document.getElementById("address").value;
    let password = document.getElementById("password").value;

    // 🔥 Validation
    if (!name || !email || !mobile || !dob || !city || !address || !password) {
        alert("All fields required");
        return;
    }

    if (!email.includes("@")) {
        alert("Invalid Email");
        return;
    }

    if (mobile.length != 10) {
        alert("Mobile must be 10 digits");
        return;
    }

    if (password.length < 4) {
        alert("Password too short");
        return;
    }

    // Get existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add new user
    users.push({ name, email, mobile, dob, city, address, password });

    // 🔹 AJAX POST simulation
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "/save", true);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(users));

    // Save to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully");
}

function login() {

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let found = users.find(u => u.email === email && u.password === password);

    if (found) {
        document.getElementById("msg").innerText = "Login Successful";
        window.location.href = "data.html";
    } else {
        document.getElementById("msg").innerText = "Invalid Credentials";
    }
}