# Weather Dashboard — API Fetch & Async/Await

Fetch live weather data from a public API and display it in a clean dashboard.

## What You'll Learn

- `fetch()` and `async/await` for API calls
- Handling JSON responses
- Loading states and error handling
- User-triggered data fetching (search)
- DOM updates from API data

## Tech Stack

- **HTML** — page structure
- **CSS** — dashboard styling
- **JavaScript** — API calls and DOM manipulation

## Getting Started

```bash
# 1. Clone this repo
git clone https://github.com/LoisBN/fpp-weather-fetch.git
cd fpp-weather-fetch

# 2. Open in your browser
# Option A: Right-click index.html → Open With → your browser
# Option B: Use the Live Server extension in VS Code (click "Go Live")
```

No `npm install` needed — this is a pure HTML/CSS/JS project!

## Project Structure

```
fpp-weather-fetch/
├── index.html         ← Dashboard layout
├── style.css          ← Dashboard styles
├── fetch-practice.js  ← API fetch functions (edit this!)
└── weather-ui.js      ← DOM update functions (edit this!)
```

## Your Exercise Tasks

See the exercise instructions on the course platform. The short version:

1. Clone and open the project in your browser
2. Write an async fetch function for the weather API
3. Display temperature, conditions, and city name
4. Add loading and error states
5. Add a city search input

## Hints

- Free weather API: `https://wttr.in/London?format=j1`
- Always `console.log` the response first to see the data shape
- Wrap fetch in `try/catch` for error handling
- Show "Loading..." before fetch, clear it after
- Use `event.preventDefault()` on form submit to prevent page reload

---

Built for [AI Code Academy](https://aicode-academy.com) — From Prompt to Production course.
