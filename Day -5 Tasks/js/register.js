// Registration page: DOM selectors, validation, events and Local Storage.
const STORAGE_KEY = "studentPortalUser";

const registerForm = document.querySelector("#registerForm");
const messageBox = document.querySelector("#message");
const fullNameInput = document.querySelector("#fullName");
const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirmPassword");

// Attribute-way event handler demonstration.
// The HTML brand panel uses onmouseover and onmouseout attributes.
window.showBrandHint = function () {
  const hint = document.getElementById("brandHint");
  hint.textContent = "Thanks for visiting! Complete the form to create your account.";
  hint.style.color = "#ffffff";
};
window.hideBrandHint = function () {
  document.getElementById("brandHint").textContent = "A simple space to get started.";
};

// Property-way event handling: onclick.
document.querySelector("#togglePassword").onclick = function () {
  const shouldShow = passwordInput.type === "password";
  passwordInput.type = shouldShow ? "text" : "password";
  confirmPasswordInput.type = shouldShow ? "text" : "password";
  this.textContent = shouldShow ? "Hide" : "Show";
};

// Property-way event handling: onchange.
emailInput.onchange = function () {
  this.value = this.value.trim().toLowerCase();
};

// Event listener-way: keyboard event.
usernameInput.addEventListener("keydown", (event) => {
  if (event.key === " ") {
    event.preventDefault();
    showMessage("Username cannot contain spaces.", "error");
  }
});

// Reusable message and field error helpers.
function showMessage(message, type) {
  messageBox.textContent = message; // textContent updates text safely.
  messageBox.className = `message show ${type}`;
}
function setFieldError(field, message) {
  const errorElement = document.getElementById(`${field.id}Error`);
  errorElement.textContent = message;
  field.classList.toggle("invalid", Boolean(message));
}
function clearErrors() {
  [fullNameInput, usernameInput, emailInput, passwordInput, confirmPasswordInput]
    .forEach((field) => setFieldError(field, ""));
  messageBox.textContent = "";
  messageBox.className = "message";
}

registerForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Form event: stop page reload.
  clearErrors();

  const fullName = fullNameInput.value.trim(); // Reading input values.
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  let isValid = true;

  if (fullName.length < 2) {
    setFieldError(fullNameInput, "Enter your full name (at least 2 characters).");
    isValid = false;
  }
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    setFieldError(usernameInput, "Use 3–20 letters, numbers or underscores; no spaces.");
    isValid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError(emailInput, "Enter a valid email address.");
    isValid = false;
  }
  if (password.length < 6) {
    setFieldError(passwordInput, "Password must contain at least 6 characters.");
    isValid = false;
  }
  if (confirmPassword !== password || confirmPassword.length === 0) {
    setFieldError(confirmPasswordInput, "Passwords do not match.");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please correct the highlighted fields.", "error");
    return;
  }

  // getItem() checks whether a registration already exists.
  const existingUser = localStorage.getItem(STORAGE_KEY);
  if (existingUser) {
    try {
      const parsedUser = JSON.parse(existingUser);
      if (parsedUser.username.toLowerCase() === username.toLowerCase()) {
        setFieldError(usernameInput, "This username is already registered.");
        showMessage("An account with this username already exists. Sign in instead.", "error");
        return;
      }
    } catch (error) {
      console.warn("Stored account data was invalid; a new registration will replace it.");
    }
  }

  const user = { fullName, username, email, password };
  // setItem() stores the registration object as a JSON string.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));

  showMessage("Registration successful! Redirecting to sign in…", "success");
  registerForm.reset();

  // DOM manipulation: create a temporary confirmation element.
  const confirmation = document.createElement("p");
  confirmation.textContent = "Your account details have been saved in this browser.";
  confirmation.className = "security-note";
  registerForm.after(confirmation);

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1100);
});
