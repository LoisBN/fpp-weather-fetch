# Weather Fetch — API Fundamentals

Learn to fetch data from public APIs using JavaScript.

## Getting Started

```bash
git clone https://github.com/LoisBN/fpp-weather-fetch.git
cd fpp-weather-fetch
```

Open `index.html` in your browser or run `node fetch-practice.js`.

## Your Tasks

1. Complete the `fetchWeather` function to call the weather API
2. Parse the JSON response and extract temperature, condition, and location data
3. Add error handling for failed requests using `.catch()`
4. Build a simple weather card in the HTML page to display results
5. Add Enter key support to the search input

## Project Structure

```
.
├── index.html          # HTML page with search UI
├── fetch-practice.js   # Main API fetching logic (TODO)
├── weather-ui.js       # DOM manipulation and event handlers (TODO)
├── style.css           # Styling for the weather card
└── README.md           # This file
```

## Hints

- The weather API endpoint is: `https://wttr.in/{city}?format=j1`
- Use the `fetch()` function and `.json()` to parse the response
- The response data is nested; explore the structure in the browser console
- Use `document.getElementById()` to get DOM elements and `innerHTML` to update them

Built for [AI Code Academy](https://aicode-academy.com)