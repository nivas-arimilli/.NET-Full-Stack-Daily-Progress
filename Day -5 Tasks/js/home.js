// Home page: protect the page, display profile and handle logout.
const STORAGE_KEY = "studentPortalUser";
const SESSION_KEY = "studentPortalSession";

// getItem() retrieves the current tab's session.
const sessionData = sessionStorage.getItem(SESSION_KEY);

if (!sessionData) {
  // No valid session: prevent access to the home page.
  window.location.replace("login.html");
} else {
  let session;
  let user;

  try {
    session = JSON.parse(sessionData);
    user = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace("login.html");
  }

  if (!user || !session || session.username !== user.username) {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace("login.html");
  } else {
    // textContent displays user-provided values safely.
    document.querySelector("#welcomeHeading").textContent = `Welcome, ${user.fullName}!`;
    document.querySelector("#profileName").textContent = user.fullName;
    document.querySelector("#profileUsername").textContent = user.username;
    document.querySelector("#profileEmail").textContent = user.email;
  }
}

// Property-way event handling: onclick for logout.
document.querySelector("#logoutButton").onclick = function () {
  // clear() removes all sessionStorage entries in this tab.
  sessionStorage.clear();
  window.location.replace("login.html");
};

// Read stored account data: Local Storage getItem().
document.querySelector("#readStorage").addEventListener("click", () => {
  const savedAccount = localStorage.getItem(STORAGE_KEY);
  const output = document.querySelector("#storageMessage");
  output.textContent = savedAccount
    ? `getItem(): Account found for ${JSON.parse(savedAccount).username}.`
    : "getItem(): No registered account is stored.";
  console.log("localStorage.getItem():", savedAccount);
});

// removeItem() removes only the registration record.
document.querySelector("#removeAccount").addEventListener("click", () => {
  const confirmed = window.confirm("Remove the saved account? You will be redirected to register again.");
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  document.querySelector("#storageMessage").textContent =
    "removeItem(): Registration record removed. Redirecting to registration…";
  setTimeout(() => window.location.replace("register.html"), 900);
});

// clear() removes all Local Storage data for this website/origin.
document.querySelector("#clearLocal").addEventListener("click", () => {
  const confirmed = window.confirm("Clear ALL Local Storage data for this website? The saved account will be deleted.");
  if (!confirmed) return;

  localStorage.clear();
  sessionStorage.clear();
  document.querySelector("#storageMessage").textContent =
    "localStorage.clear() and sessionStorage.clear() executed. Redirecting to registration…";
  setTimeout(() => window.location.replace("register.html"), 900);
});

// DOM creation and removal example: create a small live session note.
const sessionNote = document.createElement("p");
sessionNote.textContent = "Your login is active in this browser tab.";
sessionNote.className = "storage-message";
document.querySelector(".dashboard").appendChild(sessionNote);

// Demonstrate remove(): remove the note after a short time.
setTimeout(() => {
  if (sessionNote.parentNode) sessionNote.remove();
}, 8000);
