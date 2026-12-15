# User Registration, Login and Home Page Application

A responsive frontend learning project demonstrating JavaScript DOM manipulation, DOM events, Local Storage and Session Storage.

## Project Structure

```text
User-Authentication/
├── register.html
├── login.html
├── home.html
├── css/
│   └── style.css
└── js/
    ├── register.js
    ├── login.js
    └── home.js
```

## How to Run

1. Download or clone the project.
2. Open the `User-Authentication` folder in VS Code.
3. Run `register.html` using a local development server such as the VS Code Live Server extension, or open it directly in a modern browser.
4. Register an account using sample/test credentials.
5. After registration, sign in using the same username and password.
6. The home page displays the registered user's name, username and email.
7. Use **Log out** to clear the session and return to the login page.

For consistent browser storage behavior across pages, run all pages from the same origin (same protocol, host and port). Do not open pages using different origins.

## Concepts Demonstrated

### DOM manipulation
- `getElementById()`, `querySelector()`, `querySelectorAll()`-style selection.
- `innerHTML` is intentionally avoided for user-provided values; `textContent` is used for safe text updates.
- Dynamic CSS classes and inline styles.
- `createElement()`, `appendChild()` and `remove()`.
- Reading input `.value` and form validation.

### DOM events
- Attribute way: inline `onmouseover` and `onmouseout` handlers.
- Property way: `onclick` and `onchange`.
- Event listener way: `addEventListener()` for submit, keyboard and click events.

### Local Storage
- `setItem()` saves the registration object.
- `getItem()` reads the registration object.
- `removeItem()` deletes the account record.
- `clear()` deletes all Local Storage entries for this origin (optional demonstration control).

### Session Storage
- `setItem()` creates a login session after successful authentication.
- `getItem()` checks the session before showing the home page.
- `removeItem()` is demonstrated when invalidating a session.
- `clear()` runs when the user logs out.

## Security Note

This is a frontend-only educational exercise. Passwords are stored in Local Storage in plain text to satisfy the practical's learning requirement. This is **not secure** and must never be used for real accounts. A production application must authenticate on a backend, store securely hashed passwords, and validate sessions or tokens on the server.

## Author

Add your name and GitHub profile here.
