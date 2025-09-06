document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const loginMessage = document.getElementById("loginMessage");
  const loginLink = document.getElementById("login-link");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if (username === "admin" && password === "1234") {
        localStorage.setItem("loggedIn", "true");
        loginMessage.textContent = "Login successful!";
        setTimeout(() => window.location.href = "index.html", 1000);
      } else {
        loginMessage.textContent = "Invalid username or password.";
      }
    });
  }

  if (loginLink && localStorage.getItem("loggedIn") === "true") {
    loginLink.textContent = "Logout";
    loginLink.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("loggedIn");
      window.location.reload();
    });
  }
});