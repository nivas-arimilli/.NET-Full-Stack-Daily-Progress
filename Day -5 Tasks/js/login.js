// Login page: retrieve registration from Local Storage and create a session.
const STORAGE_KEY = "studentPortalUser";
const SESSION_KEY = "studentPortalSession";

const loginForm = document.querySelector("#loginForm");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const messageBox = document.querySelector("#message");

// Property-way event handling: onclick toggles password visibility.
document.querySelector("#togglePassword").onclick = function () {
  const shouldShow = passwordInput.type === "password";
  passwordInput.type = shouldShow ? "text" : "password";
  this.textContent = shouldShow ? "Hide" : "Show";
};

// Attribute-way event handling: inline onmouseover/onmouseout.
window.loginPanelEnter = function () {
  document.querySelector(".login-wrap h2").style.color = "#3659d9";
};
window.loginPanelLeave = function () {
  document.querySelector(".login-wrap h2").style.color = "";
};

// Keyboard event using addEventListener().
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    loginForm.requestSubmit();
  }
});

function showMessage(message, type) {
  messageBox.textContent = message;
  messageBox.className = `message show ${type}`;
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    showMessage("Please enter both username and password.", "error");
    return;
  }

  // getItem() retrieves the registered account.
  const storedUser = localStorage.getItem(STORAGE_KEY);
  if (!storedUser) {
    showMessage("No registered account found. Please register first.", "error");
    return;
  }

  let user;
  try {
    user = JSON.parse(storedUser);
  } catch (error) {
    showMessage("Saved account data is invalid. Please register again.", "error");
    return;
  }

  if (
    user.username.toLowerCase() !== username.toLowerCase() ||
    user.password !== password
  ) {
    showMessage("Invalid username or password. Please try again.", "error");
    return;
  }

  // setItem() creates a tab-scoped login session.
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({
    username: user.username,
    loggedInAt: new Date().toISOString()
  }));

  showMessage("Login successful! Opening your dashboard…", "success");
  setTimeout(() => {
    window.location.href = "home.html";
  }, 650);
});
