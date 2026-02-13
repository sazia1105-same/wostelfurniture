// LOGIN FUNCTION
function loginUser(event) {
  event.preventDefault(); // stop page reload

  const emailInput = document.querySelector('input[type="email"]');
  const passwordInput = document.querySelector('input[type="password"]');

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  // Get users from localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check user
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    alert("❌ Invalid Email or Password");
    return;
  }

  // Save login session
  localStorage.setItem("loggedInUser", JSON.stringify(user));

  alert("✅ Login Successful!");

  // Redirect after login
  window.location.href = "index.html"; // home page
}
