const apiKey = "82de56e8552be8b96d95971589f2e227";
const lat = -4.325;
const lon = 15.3222;
const units = "metric"; 

const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
const forecastUrl = `https://api.openweathermap.org{lat}&lon=${lon}&units=${units}&appid=${apiKey}`;

async function loadWeatherDashboard() {
    try {
        // 1. Trigger both API requests concurrently
        const [currentResponse, forecastResponse] = await Promise.all([
            fetch(currentWeatherUrl),
            fetch(forecastUrl)
        ]);

        // 2. Verify both responses succeeded
        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error('One or more weather endpoints failed to respond');
        }

        // 3. Parse both JSON payloads concurrently
        const [currentData, forecastData] = await Promise.all([
            currentResponse.json(),
            forecastResponse.json()
        ]);

        // 4. Render UI sections
        renderCurrentWeather(currentData);
        renderForecast(forecastData);

    } catch (error) {
        console.error('Asynchronous weather error:', error);
        document.getElementById('description').textContent = 'Unable to load weather data.';
    }
}

function renderCurrentWeather(data) {
    const tempUnit = units === 'metric' ? '°C' : '°F';
    const temp = Math.round(data.main.temp);
    const desc = data.weather[0].description;
    const icon = data.weather[0].icon;

    const graphic = document.getElementById('graphic');
    graphic.src = `https://api.openweathermap.org{icon}@2x.png`;
    graphic.alt = desc;

    document.getElementById('temperature').textContent = `Current Temp: ${temp}${tempUnit}`;
    document.getElementById('description').textContent =
        desc.charAt(0).toUpperCase() + desc.slice(1);
}

function renderForecast(data) {
    const tempUnit = units === 'metric' ? '°C' : '°F';
    const forecastContainer = document.getElementById('forecast');
    forecastContainer.innerHTML = '';

    const today = new Date().toISOString().split('T');

    const threeDayForecast = data.list
        .filter(item => item.dt_txt.includes('12:00:00') && !item.dt_txt.startsWith(today))
        .slice(0, 3);

    threeDayForecast.forEach(day => {
        const date = new Date(day.dt * 1000);
        const dayLabel = date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
        const dayTemp = Math.round(day.main.temp);
        const dayIcon = day.weather.icon;
        const dayDesc = day.weather.description;

        const dayCard = document.createElement('div');
        dayCard.classList.add('forecast-day');
        dayCard.innerHTML = `
      <p><strong>${dayLabel}</strong></p>
      <img src="https://openweathermap.org${dayIcon}.png" alt="${dayDesc}" loading="lazy">
      <p>${dayTemp}${tempUnit}</p>
    `;
        forecastContainer.appendChild(dayCard);
    });
}

// Execute async pipeline
loadWeatherDashboard();

