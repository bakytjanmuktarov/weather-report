const card = document.querySelector('.weather-report');
const input = document.querySelector('input');
const button = document.querySelector('button');
const icon = document.querySelector('.weather-image');
const temp = document.querySelector('.temp');
const city = document.querySelector('.city');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');

async function search() {
    const name = input.value;
    if (name === '') {
        card.classList.remove('active', 'not-found');
        return;
    }

    try {
        const response = await fetch('https://wttr.in/' + name + '?format=j1');
        if (!response.ok) throw new Error();
        const data = await response.json();
        const now = data.current_condition[0];
        temp.textContent = now.temp_C + '°C';
        city.textContent = name;
        humidity.textContent = now.humidity + '%';
        wind.textContent = now.windspeedKmph + ' км/ч';
        const text = now.weatherDesc[0].value.toLowerCase();
        if (text.includes('sun') || text.includes('clear')) {
            icon.textContent = '☀️';
        } else if (text.includes('rain')) {
            icon.textContent = '🌧️';
        } else if (text.includes('snow')) {
            icon.textContent = '❄️';
        } else {
            icon.textContent = '☁️';
        }
        card.classList.remove('not-found');
        card.classList.add('active');
    } catch (error) {
        card.classList.remove('active');
        card.classList.add('not-found');
    }
}
button.addEventListener('click', search);
input.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        search();
    }
});
