Прогноз погоды

Простой сайт, который показывает текущую погоду. Нужно написать город и нажать на поиск. Внешний вид сделан по моему макету в Figma.
Возможности
Поиск погоды по названию города (кнопкой или клавишей Enter)
Температура, влажность и скорость ветра
Погодные условия смайликами: ясно, облачно, дождь, снег, гроза
Сообщение, если город не найден
Свежие данные без API-ключа
Что я использовал
HTML
CSS (flexbox, transitions)
JavaScript (fetch, async/await)
Open-Meteo API
API

В проекте используется бесплатный Open-Meteo. Делается два запроса.

Поиск координат города:
GET https://geocoding-api.open-meteo.com/v1/search?name=Бишкек&count=1&language=ru
Погода по координатам:
GET https://api.open-meteo.com/v1/forecast?latitude=42.87&longitude=74.59&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code

Пример части ответа (current):

json
{
  "temperature_2m": 7.2,
  "relative_humidity_2m": 79,
  "wind_speed_10m": 6.1,
  "weather_code": 61
}
Структура проекта
index.html
style.css
script.js
img/logokaif.svg
README.md
Установка

Скачайте проект с GitHub, распакуйте ZIP-архив и откройте папку в VS code.

Запуск

Есть два варианта:

Открыть опубликованный сайт по ссылке, прикреплённой в ассайнменте.
Скачать проект и запустить index.html через Live Server.

Для работы нужен интернет, потому что погода загружается из API.

Как это работает

Когда пользователь вводит город и нажимает на поиск, script.js через fetch находит координаты города, затем получает по ним погоду и показывает её на странице.
