const API_KEY = "ca018df54353f065aaed7d802825b8be";

const els = {
  input:       () => document.getElementById("inputCity"),
  btn:         () => document.getElementById("btnData"),
  card:        () => document.getElementById("showData"),
  error:       () => document.getElementById("errorBox"),
  errorMsg:    () => document.getElementById("errorMsg"),
  loading:     () => document.getElementById("loadingBox"),
  cityName:    () => document.getElementById("cityName"),
  countryName: () => document.getElementById("countryName"),
  badge:       () => document.getElementById("conditionBadge"),
  icon:        () => document.getElementById("weatherIcon"),
  temp:        () => document.getElementById("tempValue"),
  feelsLike:   () => document.getElementById("feelsLike"),
  humidity:    () => document.getElementById("humidity"),
  wind:        () => document.getElementById("windSpeed"),
  visibility:  () => document.getElementById("visibility"),
};

const weatherEmoji = {
  Thunderstorm: "⛈️", Drizzle: "🌦️", Rain: "🌧️",
  Snow: "❄️", Clear: "☀️", Clouds: "☁️",
  Mist: "🌫️", Fog: "🌫️", Haze: "🌫️",
};

function kelvinToCelsius(k) {
  return Math.round(k - 273.15) + "°C";
}

function setVisible(el, show) {
  el.classList.toggle("d-none", !show);
}

function showError(msg) {
  els.errorMsg().textContent = msg;
  setVisible(els.error(), true);
  setVisible(els.card(), false);
}

function renderData(data) {
  if (data.cod !== 200) {
    showError(data.message || "City not found. Please try again.");
    return;
  }

  const main = data.weather[0].main;

  els.cityName().textContent    = data.name;
  els.countryName().textContent = data.sys.country;
  els.badge().textContent       = data.weather[0].description;
  els.icon().textContent        = weatherEmoji[main] || "🌡️";
  els.temp().textContent        = kelvinToCelsius(data.main.temp);
  els.feelsLike().textContent   = `Feels like ${kelvinToCelsius(data.main.feels_like)}`;
  els.humidity().textContent    = data.main.humidity + "%";
  els.wind().textContent        = data.wind.speed + " m/s";
  els.visibility().textContent  = (data.visibility / 1000).toFixed(1) + " km";

  setVisible(els.error(), false);
  setVisible(els.card(), true);
}

async function fetchWeather(city) {
  if (!city.trim()) {
    showError("Please enter a city name.");
    return;
  }

  setVisible(els.error(), false);
  setVisible(els.loading(), true);
  setVisible(els.card(), false);
  els.btn().disabled = true;

  try {
    const res  = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`);
    const data = await res.json();
    renderData(data);
  } catch (err) {
    showError("Network error. Please check your connection.");
  } finally {
    setVisible(els.loading(), false);
    els.btn().disabled = false;
  }
}

// Button click
document.getElementById("btnData").addEventListener("click", () => {
  fetchWeather(els.input().value);
});

// Enter key
document.getElementById("inputCity").addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchWeather(els.input().value);
});
