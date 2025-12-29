function signup() {
    const user = {
        name: name.value,
        email: email.value,
        password: password.value
    };

    if (user.password.length < 6) {
        alert("Password too short");
        return;
    }

    localStorage.setItem("user", JSON.stringify(user));
    location.href = "otp.html";
}

function verifyOTP() {
    alert("OTP Verified 🎉");
    location.href = "index.html";
}

function login() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (
        loginEmail.value === user.email &&
        loginPassword.value === user.password
    ) {
        location.href = "dashboard.html";
    } else {
        alert("Invalid Login");
    }
}

function logout() {
    location.href = "index.html";
}

function toggleDark() {
    document.body.classList.toggle("dark");
}