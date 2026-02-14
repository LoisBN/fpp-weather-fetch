// TODO: Complete the fetchWeather function
// This function should:
// 1. Use fetch() to call the weather API
// 2. Parse the JSON response
// 3. Extract temperature, condition, and location data
// 4. Handle errors with .catch()

async function fetchWeather(city) {
  const apiUrl = `https://wttr.in/${city}?format=j1`;
  
  try {
    // TODO: Make the fetch request
    // TODO: Parse the response as JSON
    // TODO: Extract the relevant data from the response
    // TODO: Call displayWeather with the parsed data
    
    console.log('fetchWeather called with city:', city);
  } catch (error) {
    // TODO: Handle errors appropriately
    console.error('Error fetching weather:', error);
  }
}

// TODO: Create a displayWeather function that takes the weather data
// and updates the DOM with the information

function displayWeather(weatherData) {
  // TODO: Update the results div with the weather information
  // Display city name, temperature, and weather condition
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { fetchWeather, displayWeather };
}
