// script.js
const API_KEY = '0770f3b30ee23eb0e293c03d85c3ebba';

const input = document.getElementById('city-name');
const searchBtn = document.getElementById('search-btn');
const result = document.querySelector('.weather-result');
// Add event listener for 'Enter' key press on the input field
input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});
// search button click event
searchBtn.addEventListener('click', async () => {
    const cityname = input.value.trim();
    if (cityname === '') {
        alert('Please enter a city name');
        return;
    }
    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}&units=metric`;
    result.innerHTML = '<p>Loading...</p>';
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.cod !== 200) {
            result.innerHTML = `<p>${data.message}</p>`;
            return;
        }
        console.log(data);
        console.log(result);
        // Get the weather icon URL
        const icon =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            // Display the weather information in the result div
        result.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <img src="${icon}" alt="${data.weather[0].description}">
    <p>🌡 Temperature: ${data.main.temp}°C</p>
    <p>🥵 Feels Like: ${data.main.feels_like}°C</p>
    <p>☁ Weather: ${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>💨 Wind Speed: ${data.wind.speed} m/s</p>

`;
        input.value = '';
    } catch (error) {
        result.innerHTML =
            '<p>Failed to fetch weather data.</p>';

        console.error('Fetch error:', error);
    }
});

