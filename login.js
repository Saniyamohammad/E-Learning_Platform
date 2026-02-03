const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
    e.preventDefault(); 
    validateLogin();
});

function validateLogin() {
    let isValid = true;
    
    // Regular Expression for email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Email Check
    if (username.value.trim() === "") {
        showError(username, "Email is required");
        isValid = false;
    } else if (!emailPattern.test(username.value.trim())) {
        showError(username, "Please enter a valid email (e.g. name@mail.com)");
        isValid = false;
    } else {
        clearError(username);
    }

    // Password Check (Accepts anything as long as it's not empty)
    if (password.value.trim() === "") {
        showError(password, "Password is required");
        isValid = false;
    } else {
        clearError(password);
    }

    // If both are filled and email is valid
    if (isValid) {
        successMsg.textContent = "Login Successful! Redirecting...";
        successMsg.style.color = "#28a745";
        
        // Wait 1.5 seconds then go to homepage
        setTimeout(() => {
            window.location.href = "pg1.html"; 
        }, 1500);
    }
}

function showError(input, message) {
    const small = input.parentElement.querySelector("small");
    small.textContent = message;
    small.style.visibility = "visible";
    input.style.borderColor = "#ff4d4d";
}

function clearError(input) {
    const small = input.parentElement.querySelector("small");
    small.style.visibility = "hidden";
    input.style.borderColor = "#ddd";
}