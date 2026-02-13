// forgot.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("forgotForm");
  const emailInput = document.getElementById("email");
  const errorMsg = document.getElementById("error-msg");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    const email = emailInput.value.trim();

    // Clear previous messages
    errorMsg.innerText = "";
    errorMsg.style.color = "red";

    // Email validation
    if (email === "") {
      errorMsg.innerText = "❌ Email field cannot be empty";
      return;
    }

    if (!validateEmail(email)) {
      errorMsg.innerText = "❌ Please enter a valid email address";
      return;
    }

    // Simulate API / backend request
    errorMsg.style.color = "green";
    errorMsg.innerText = "✅ Reset link sent to your email!";

    // Optional: clear input
    emailInput.value = "";

    // Optional redirect after 3 sec
    setTimeout(() => {
      window.location.href = "login.html";
    }, 3000);
  });
});

// Email validation function
function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}
