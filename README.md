# WeatherNow: City Weather Dashboard

Week 1 task for the SkillMe remote web development internship.

A static weather dashboard layout built with semantic HTML, flexbox and CSS variables, filled with sample data.

## Features
- Search form with a visible label and `aria-label`
- Current-weather card (city, temperature, conditions, icon, wind, humidity)
- Row of 7 forecast cards sharing one `.forecast-card` class
- Responsive: forecast row scrolls horizontally on small screens
- No inline styles

## Run
Open `index.html` in a browser.

## Next
Fetch real data with JavaScript and a weather API.
## Week 2
- Dashboard is now rendered with JavaScript from a `sampleWeather` object
- Forecast cards are created by `renderForecast()`, not written in HTML
- °C/°F toggle (temperatures stored in Celsius, converted when rendering)
- Search form rejects empty input and shows the typed city name
- Background colour changes with the current weather condition

## Week 3
- Live weather from the free Open-Meteo API (no API key needed)
- Two chained calls: city name to coordinates (geocoding), then coordinates to weather
- Loading message, "City not found" message and a friendly network error message
- Search button is disabled while loading
- API response is mapped to the same data shape the Week 2 render functions use
- °C/°F toggle still works with live data
- Stretch goal: "Use my location" button with `navigator.geolocation`
