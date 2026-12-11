// WeatherNow: script.js (Week 3)
// Live data from the free Open-Meteo API (no API key needed).
// Temperatures are stored in Celsius and converted only when rendering.

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";
const DEFAULT_CITY = "Visakhapatnam";

let weatherData = null;
let unit = "C";

const form = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector(".search-btn");
const locationBtn = document.querySelector("#location-btn");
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

// Open-Meteo weather_code -> text
function getCondition(code) {
  if (code === 0) return "sunny";
  if (code === 1 || code === 2) return "partly cloudy";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "foggy";
  if (code >= 51 && code <= 67) return "rain";
  if (code >= 71 && code <= 77) return "snow";
  if (code >= 80 && code <= 82) return "rain";
  if (code === 85 || code === 86) return "snow";
  if (code >= 95 && code <= 99) return "thunderstorm";
  return "unknown";
}

// Open-Meteo weather_code -> emoji
function getWeatherEmoji(code) {
  const emojis = {
    "sunny": "☀️",
    "partly cloudy": "⛅",
    "cloudy": "☁️",
    "foggy": "🌫️",
    "rain": "🌧️",
    "snow": "❄️",
    "thunderstorm": "⛈️"
  };
  return emojis[getCondition(code)] || "🌡️";
}

function getDayName(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString("en-IN", { weekday: "short" });
}

function showMessage(text, type) {
  message.textContent = text;
  message.className = type === "error" ? "form-message" : "form-message is-info";
}

function clearMessage() {
  message.textContent = "";
  message.className = "form-message";
}

function setLoading(isLoading) {
  searchBtn.disabled = isLoading;
  locationBtn.disabled = isLoading;
  if (isLoading) {
    showMessage("Loading...", "info");
  }
}

// ---------- API calls ----------
async function getCoordinates(city) {
  const url = `${GEO_URL}?name=${encodeURIComponent(city)}&count=1`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Geocoding request failed");
  }
  return response.json();
}

async function getWeather(lat, lon) {
  const url =
    `${WEATHER_URL}?latitude=${lat}&longitude=${lon}` +
    "&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto";
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Weather request failed");
  }
  return response.json();
}

// Convert the API response into the same shape as the Week 2 sampleWeather object
function buildWeatherData(label, json) {
  console.log("Raw API data:", json);
  const daily = json.daily.time.map(function (date, i) {
    return {
      date: date,
      code: json.daily.weather_code[i],
      max: json.daily.temperature_2m_max[i],
      min: json.daily.temperature_2m_min[i]
    };
  });
  return {
    city: label,
    current: {
      temp: json.current.temperature_2m,
      code: json.current.weather_code,
      wind: json.current.wind_speed_10m,
      humidity: json.current.relative_humidity_2m
    },
    daily: daily
  };
}

// ---------- Rendering ----------
function renderCurrent(city, data) {
  const condition = getCondition(data.code);
  document.querySelector(".city-name").textContent = city;
  document.querySelector(".current-temp").textContent = formatTemp(data.temp);
  document.querySelector(".conditions").textContent = condition;
  document.querySelector(".current-icon").textContent = getWeatherEmoji(data.code);
  document.querySelector(".wind-value").textContent = Math.round(data.wind) + " km/h";
  document.querySelector(".humidity-value").textContent = Math.round(data.humidity) + "%";
  document.body.dataset.condition = condition;
}

function renderForecast(days) {
  forecastRow.innerHTML = days
    .map(function (day) {
      return `
        <article class="forecast-card">
          <h3 class="day">${getDayName(day.date)}</h3>
          <span class="icon" aria-hidden="true">${getWeatherEmoji(day.code)}</span>
          <p class="temps">
            <span class="max">${formatTemp(day.max)}</span>
            <span class="min">${formatTemp(day.min)}</span>
          </p>
        </article>`;
    })
    .join("");
}

function renderAll() {
  toggleBtn.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
  if (!weatherData) {
    return;
  }
  renderCurrent(weatherData.city, weatherData.current);
  renderForecast(weatherData.daily);
}

// ---------- Loading a city or a location ----------
async function loadCity(city) {
  setLoading(true);
  try {
    const geo = await getCoordinates(city);
    if (!geo.results || geo.results.length === 0) {
      showMessage("City not found. Please check the spelling and try again.", "error");
      return;
    }
    const place = geo.results[0];
    const label = place.country_code ? place.name + ", " + place.country_code : place.name;
    const json = await getWeather(place.latitude, place.longitude);
    weatherData = buildWeatherData(label, json);
    renderAll();
    clearMessage();
  } catch (error) {
    console.error(error);
    showMessage("Network error. Please check your internet connection and try again.", "error");
  } finally {
    setLoading(false);
    if (message.textContent === "Loading...") {
      clearMessage();
    }
  }
}

async function loadLocation(lat, lon) {
  setLoading(true);
  try {
    const json = await getWeather(lat, lon);
    weatherData = buildWeatherData("Your location", json);
    renderAll();
    clearMessage();
  } catch (error) {
    console.error(error);
    showMessage("Network error. Please check your internet connection and try again.", "error");
  } finally {
    setLoading(false);
    if (message.textContent === "Loading...") {
      clearMessage();
    }
  }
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
    showMessage("Please enter a city name.", "error");
    return;
  }

  loadCity(city);
});

locationBtn.addEventListener("click", function () {
  if (!navigator.geolocation) {
    showMessage("Your browser does not support location.", "error");
    return;
  }
  showMessage("Getting your location...", "info");
  navigator.geolocation.getCurrentPosition(
    function (position) {
      loadLocation(position.coords.latitude, position.coords.longitude);
    },
    function () {
      showMessage("Could not get your location. Please allow location access.", "error");
    }
  );
});

// First load
renderAll();
loadCity(DEFAULT_CITY);
