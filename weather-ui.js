// TODO: Get the input element, button, and results div from the DOM
// TODO: Add an event listener to the button for when the user searches
// TODO: When the button is clicked:
//   1. Get the city name from the input
//   2. Call fetchWeather(city)
//   3. Clear the input field
//   4. Display the results

function initializeUI() {
  const cityInput = document.getElementById('cityInput');
  const searchBtn = document.getElementById('searchBtn');
  const resultsDiv = document.getElementById('results');
  
  // TODO: Add click event listener to searchBtn
  // TODO: Inside the listener, get the input value and call fetchWeather
  
  // TODO: Also add Enter key support for the input field
}

// TODO: Create a function to display weather results in the DOM
function displayResults(weatherData) {
  const resultsDiv = document.getElementById('results');
  // TODO: Build HTML for the weather card
  // Display: city name, current temperature, weather condition
  // Add some styling with CSS classes
}

// Initialize the UI when the page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeUI);
} else {
  initializeUI();
}
