// WeatherNow: script.js (Week 2)
// Data is stored in Celsius and converted only when rendering.

const sampleWeather = {
  city: "Visakhapatnam, IN",
  current: { temp: 29, condition: "partly cloudy", wind: 14, humidity: 72 },
  daily: [
    { date: "2026-12-10", condition: "sunny", max: 32, min: 25 },
    { date: "2026-12-11", condition: "partly cloudy", max: 31, min: 25 },
    { date: "2026-12-12", condition: "cloudy", max: 30, min: 24 },
    { date: "2026-12-13", condition: "rain", max: 28, min: 24 },
    { date: "2026-12-14", condition: "rain", max: 27, min: 23 },
    { date: "2026-12-15", condition: "partly cloudy", max: 30, min: 24 },
    { date: "2026-12-16", condition: "sunny", max: 33, min: 26 }
  ]
};

let unit = "C";
let cityLabel = sampleWeather.city;

const form = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const message = document.querySelector("#form-message");
const toggleBtn = document.querySelector("#unit-toggle");
const forecastRow = document.querySelector("#forecast-row");

// ---------- Helpers ----------
function toFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function formatTemp(c) {
  if (unit === "F") {
    return Math.round(toFahrenheit(c)) + "°F";
  }
  return Math.round(c) + "°C";
}

function getWeatherEmoji(condition) {
  const emojis = {
    "sunny": "☀️",
    "partly cloudy": "⛅",
    "cloudy": "☁️",
    "rain": "🌧️"
  };
  return emojis[condition] || "🌡️";
}

function getDayName(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short" });
}

// ---------- Rendering ----------
function renderCurrent(data) {
  document.querySelector(".city-name").textContent = cityLabel;
  document.querySelector(".current-temp").textContent = formatTemp(data.temp);
  document.querySelector(".conditions").textContent = data.condition;
  document.querySelector(".current-icon").textContent = getWeatherEmoji(data.condition);
  document.querySelector(".wind-value").textContent = data.wind + " km/h";
  document.querySelector(".humidity-value").textContent = data.humidity + "%";
  document.body.dataset.condition = data.condition;
}

function renderForecast(days) {
  forecastRow.innerHTML = days
    .map(function (day) {
      return `
        <article class="forecast-card">
          <h3 class="day">${getDayName(day.date)}</h3>
          <span class="icon" aria-hidden="true">${getWeatherEmoji(day.condition)}</span>
          <p class="temps">
            <span class="max">${formatTemp(day.max)}</span>
            <span class="min">${formatTemp(day.min)}</span>
          </p>
        </article>`;
    })
    .join("");
}

function renderAll() {
  renderCurrent(sampleWeather.current);
  renderForecast(sampleWeather.daily);
  toggleBtn.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
}

// ---------- Events ----------
toggleBtn.addEventListener("click", function () {
  unit = unit === "C" ? "F" : "C";
  renderAll();
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (city === "") {
    message.textContent = "Please enter a city name.";
    return;
  }

  message.textContent = "";
  cityLabel = city;
  renderAll();
});

// First render
renderAll();
