
function checkPassword() {
    let password = document.getElementById("password").value;
    let result = document.getElementById("result");

    let score = 0;

    if (password.length >= 8) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[a-z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

let bar = document.getElementById("strengthBar");

bar.style.width = (score * 20) + "%";

if (score <= 2) {
    bar.style.background = "red";
} else if (score <= 4) {
    bar.style.background = "orange";
} else {
    bar.style.background = "green";
}
let suggestions = [];

if (password.length < 8) {
    suggestions.push("Use at least 8 characters");
}

if (!/[A-Z]/.test(password)) {
    suggestions.push("Add an uppercase letter");
}

if (!/[a-z]/.test(password)) {
    suggestions.push("Add a lowercase letter");
}

if (!/[0-9]/.test(password)) {
    suggestions.push("Add a number");
}

if (!/[^A-Za-z0-9]/.test(password)) {
    suggestions.push("Add a special character");
}

let suggestionBox = document.getElementById("suggestions");

if (password.length === 0) {
    suggestionBox.innerHTML = "Enter a sample password.";
} else if (suggestions.length === 0) {
    suggestionBox.innerHTML = "Excellent! All checks passed.";
} else {
    suggestionBox.innerHTML =
        "Suggestions:<br>" + suggestions.join("<br>");
}


    if (password.length === 0) {
        result.innerHTML = "Please enter a password!";
    } 


    else if (score <= 2) {
        result.innerHTML = "Weak Password ❌";
    } 
    else if (score <= 4) {
        result.innerHTML = "Medium Password ⚠️";
    } 
    else {
        result.innerHTML = "Strong Password ✅";
    }
}

function togglePassword() {
    let password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}

let suggestions = [];

if (password.length < 8) {
    suggestions.push("Use at least 8 characters");
}

if (!/[A-Z]/.test(password)) {
    suggestions.push("Add an uppercase letter (A-Z)");
}

if (!/[a-z]/.test(password)) {
    suggestions.push("Add a lowercase letter (a-z)");
}

if (!/[0-9]/.test(password)) {
    suggestions.push("Add a number (0-9)");
}

if (!/[^A-Za-z0-9]/.test(password)) {
    suggestions.push("Add a special character (@, #, !)");
}

let suggestionBox = document.getElementById("suggestions");



