const card = document.querySelector('.weather-report');
const input = document.querySelector('input');
const button = document.querySelector('button');
const icon = document.querySelector('.weather-image');
const temp = document.querySelector('.temp');
const city = document.querySelector('.city');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');

// Ищем город по названию
async function findCity(name) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?count=1&language=ru&name=${encodeURIComponent(name)}`;
    const data = await (await fetch(url)).json();
    if (!data.results) throw new Error('Город не найден!');
    return data.results[0];
}

// Берём погоду по координатам
async function getWeather(place) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
    const data = await (await fetch(url)).json();
    return data.current;
}

function getIcon(code) {
    if (code <= 1) return '☀️';
    if (code <= 48) return '☁️';
    if (code >= 95) return '⛈️';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return '❄️';
    return '🌧️';
}

async function search() {
    const name = input.value.trim();
    card.classList.remove('active', 'not-found');
    if (name === '') return;

    try {
        const place = await findCity(name);
        const now = await getWeather(place);

        city.textContent = place.name;
        temp.textContent = Math.round(now.temperature_2m) + '°C';
        humidity.textContent = now.relative_humidity_2m + '%';
        wind.textContent = Math.round(now.wind_speed_10m) + ' км/ч';
        icon.textContent = getIcon(now.weather_code);
        card.classList.add('active');
    } catch (error) {
        card.classList.add('not-found');
    }
}

button.addEventListener('click', search);
input.addEventListener('keydown', event => {
    if (event.key === 'Enter') search();
});
