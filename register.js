// script.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const fullname = document.getElementById("fullname");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const errorMsg = document.getElementById("error-msg");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    // clear old messages
    errorMsg.innerText = "";
    errorMsg.style.color = "red";

    const nameVal = fullname.value.trim();
    const emailVal = email.value.trim();
    const passVal = password.value.trim();
    const confirmVal = confirmPassword.value.trim();

    // Validation
    if (nameVal === "") {
      errorMsg.innerText = "❌ Please enter your full name";
      return;
    }

    if (!validateEmail(emailVal)) {
      errorMsg.innerText = "❌ Invalid email address";
      return;
    }

    if (passVal.length < 6) {
      errorMsg.innerText = "❌ Password must be at least 6 characters";
      return;
    }

    if (passVal !== confirmVal) {
      errorMsg.innerText = "❌ Passwords do not match";
      return;
    }

    // Save user (localStorage demo)
    const user = {
      name: nameVal,
      email: emailVal,
      password: passVal
    };

    // Check if user already exists
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(u => u.email === emailVal);
    if (exists) {
      errorMsg.innerText = "❌ User already exists with this email";
      return;
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    // Success
    errorMsg.style.color = "green";
    errorMsg.innerText = "✅ Registration successful! Redirecting to login...";

    // Redirect to login
    setTimeout(() => {
      window.location.href = "login.html";
    }, 2000);
  });
});

// Email validation
function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}
