import './styles.css';
import { getWeather } from './weatherApi.js';
import { updateWeatherUI, renderTemperature } from './domManager.js';

if (process.env.NODE_ENV !== 'production') {
    console.log('Looks like we are in development mode!');
}

let currentData = null;
let isCelsius = false;

const form = document.getElementById("weather-form");
const input = document.getElementById("location-input");
const toggleBtn = document.getElementById("toggle-btn");

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const city = input.value.trim();
    if (city) {
        const data = await getWeather(city);
        if (data) {
            currentData = data;
            updateWeatherUI(currentData, isCelsius);
        }
        input.value = "";
    }
});

toggleBtn.addEventListener("click", () => {
    if (!currentData) return;
    isCelsius = !isCelsius;
    renderTemperature(currentData.currentConditions.temp, isCelsius);
});
