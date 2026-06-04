document.getElementById("signUpForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission

    let valid = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.querySelectorAll("input").forEach(el => el.classList.remove("error-border"));

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const terms = document.getElementById("terms").checked;

    if (username === "") {
        document.getElementById("usernameError").textContent = "Username is required.";
        document.getElementById("username").classList.add("error-border");
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email address.";
        document.getElementById("email").classList.add("error-border");
        valid = false;
    }

    if (password.length < 8) {
        document.getElementById("passwordError").textContent = "Password must be at least 8 characters.";
        document.getElementById("password").classList.add("error-border");
        valid = false;
    }

    if (!terms) {
        document.getElementById("termsError").textContent = "You must agree to the terms and conditions.";
        valid = false;
    }

    if (valid) {
        alert("Form submitted successfully!");
    }

})

let countDown = 10;
const resendBtn = document.getElementById("resendBtn");

const timer = setInterval(() => {

    resendBtn.textContent = `Resend Verification (${countDown}s)`;
    countDown--;

    if (countDown === 0) {
        clearInterval(timer);
        resendBtn.textContent = `Resend Verification`;
        resendBtn.disabled = false;
    }}, 1000);
