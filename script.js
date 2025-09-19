const API_KEY = 'e1c3b101d5050716710638f0cb359b84'; // My API
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const loadingEl = document.getElementById('loading');

const resultContainer = document.getElementById('resultContainer');
const cityNameEl = document.getElementById('cityName');
const tempEl = document.getElementById('temp');
const conditionEl = document.getElementById('condition');
const humidityEl = document.getElementById('humidity');
const iconEl = document.getElementById('icon');

const errorContainer = document.getElementById('errorContainer');

function showLoading(show = true) {
  loadingEl.hidden = !show;
  searchBtn.disabled = show;
}

function showError(message) {
  errorContainer.textContent = message;
  errorContainer.hidden = false;
  resultContainer.hidden = true;
}

function clearError() {
  errorContainer.hidden = true;
  errorContainer.textContent = '';
}

function clearResult() {
  resultContainer.hidden = true;
  cityNameEl.textContent = '';
  tempEl.textContent = '';
  conditionEl.textContent = '';
  humidityEl.textContent = '';
  iconEl.src = '';
  iconEl.hidden = true;
}

async function getWeather(city) {
  if (!city.trim()) return showError('Please enter a city name.');

  clearError();
  clearResult();
  showLoading(true);

  const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      if (res.status === 404) showError('City not found.');
      else if (res.status === 401) showError('Invalid API key.');
      else showError(`Server error: ${res.status}`);
      return;
    }

    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    showError('Network error. Check connection.');
    console.error(err);
  } finally {
    showLoading(false);
  }
}

function displayWeather(data) {
  const city = data.name;
  const temp = Math.round(data.main.temp);
  const humidity = data.main.humidity;
  const condition = capitalize(data.weather[0].description);
  const iconCode = data.weather[0].icon;

  cityNameEl.textContent = city;
  tempEl.textContent = `${temp}°C`;
  conditionEl.textContent = condition;
  humidityEl.textContent = humidity;

  iconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  iconEl.alt = condition + ' icon';
  iconEl.hidden = false;

  resultContainer.hidden = false;
  resultContainer.classList.add('fade-in');
}

function capitalize(text) {
  return text.replace(/(^|\s)\S/g, t => t.toUpperCase());
}

searchBtn.addEventListener('click', () => getWeather(cityInput.value));
cityInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') searchBtn.click();
});

// Load default city on page load
window.addEventListener('load', () => getWeather('Kigali'));
