// Free API - No key required (uses Open-Meteo API which doesn't require authentication)
const API_BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorDiv = document.getElementById('error');
const weatherInfo = document.getElementById('weatherInfo');

// Event listeners
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchWeather();
    }
});

async function searchWeather() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        hideError();
        loadingState(true);

        // First, get city coordinates using geocoding
        const geoResponse = await fetch(`${GEOCODING_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error(`City "${city}" not found`);
        }

        const location = geoData.results[0];
        const { latitude, longitude, name, country } = location;

        // Get weather data using coordinates
        const weatherResponse = await fetch(
            `${API_BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=celsius`
        );
        const weatherData = await weatherResponse.json();

        displayWeather(name, country, latitude, longitude, weatherData);
        loadingState(false);

    } catch (error) {
        loadingState(false);
        showError(error.message);
        hideWeatherInfo();
    }
}

function displayWeather(name, country, latitude, longitude, data) {
    const current = data.current;
    const temperature = Math.round(current.temperature_2m);
    const humidity = current.relative_humidity_2m;
    const windSpeed = current.wind_speed_10m;
    const weatherCode = current.weather_code;
    
    // Convert weather code to description
    const weatherDescription = getWeatherDescription(weatherCode);
    const weatherIcon = getWeatherIcon(weatherCode);

    // Format date
    const date = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);

    // Update DOM
    document.getElementById('cityName').textContent = `${name}, ${country}`;
    document.getElementById('date').textContent = formattedDate;
    document.getElementById('temp').textContent = `${temperature}°C`;
    document.getElementById('description').textContent = weatherDescription;
    document.getElementById('feelsLike').textContent = `${temperature}°C`;
    document.getElementById('humidity').textContent = `${humidity}%`;
    document.getElementById('windSpeed').textContent = `${windSpeed} m/s`;
    document.getElementById('pressure').textContent = `${latitude}°N, ${longitude}°E`;

    // Weather icon
    document.getElementById('weatherIcon').src = weatherIcon;

    showWeatherInfo();
    cityInput.value = '';
}

// Convert WMO weather codes to descriptions
function getWeatherDescription(code) {
    const descriptions = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Foggy',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow',
        73: 'Moderate snow',
        75: 'Heavy snow',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with hail',
        99: 'Thunderstorm with hail'
    };
    return descriptions[code] || 'Unknown';
}

// Get emoji icon for weather
function getWeatherIcon(code) {
    const icons = {
        0: '☀️',
        1: '🌤️',
        2: '⛅',
        3: '☁️',
        45: '🌫️',
        48: '🌫️',
        51: '🌧️',
        53: '🌧️',
        55: '⛈️',
        61: '🌧️',
        63: '🌧️',
        65: '⛈️',
        71: '❄️',
        73: '❄️',
        75: '❄️',
        77: '❄️',
        80: '🌧️',
        81: '⛈️',
        82: '⛈️',
        85: '🌨️',
        86: '🌨️',
        95: '⛈️',
        96: '⛈️',
        99: '⛈️'
    };
    return icons[code] || '🌡️';
}

function showWeatherInfo() {
    weatherInfo.classList.remove('hidden');
}

function hideWeatherInfo() {
    weatherInfo.classList.add('hidden');
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.add('show');
}

function hideError() {
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';
}

function loadingState(isLoading) {
    searchBtn.disabled = isLoading;
    searchBtn.textContent = isLoading ? 'Searching...' : 'Search';
}
