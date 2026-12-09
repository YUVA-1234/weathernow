// WeatherNow: script.js
// Week 1 is layout only. Real weather data will be added in a later week.

const form = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const cityName = document.querySelector(".city-name");

// Stop the page from reloading when the form is submitted
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (city === "") {
    return;
  }

  // For now, just show the searched city name with the sample data.
  // Later weeks: fetch real weather for this city from an API.
  cityName.textContent = city;
  console.log("Searched city:", city);
});
