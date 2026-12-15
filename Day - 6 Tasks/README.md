# User Management Dashboard — Fetch API

A responsive user directory dashboard built with HTML, CSS and Vanilla JavaScript. It retrieves records from the DummyJSON Users API and supports search, filtering, sorting, pagination and a detailed user modal.

## Project structure

```text
User-Management/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Run the application

1. Open the `User-Management` folder in VS Code.
2. Start `index.html` with Live Server, or serve the folder using another local HTTP server.
3. Keep an internet connection available because users and profile photos are retrieved from DummyJSON.
4. Use the search field, filters and sort menu. Use Previous/Next to move through the filtered results.
5. Select **View details** on a card to open the complete user profile modal.
6. Select **Refresh data** to request the latest dataset again.

API: https://dummyjson.com/users

## Features

- Fetch API with `async` / `await`, `response.json()`, HTTP status checks and `try...catch`.
- Fetches records in API batches using `limit=10` and `skip` query parameters. All pages are loaded so client-side search, filters and sorting work across the full dataset.
- Dynamic DOM creation using `document.createElement()`, `append()`, `appendChild()` and `replaceChildren()`.
- Search by first name or last name.
- Gender, age and company department filters.
- First-name A–Z / Z–A and age ascending / descending sorting.
- Client-side pagination with 10 users per page.
- Loading, error and no-results states.
- Total, gender-wise and department counts.
- Responsive layout and detailed profile modal.

## Notes

The DummyJSON API is a demonstration API and returns sample user data. The dashboard does not create, update or delete server-side user records.
