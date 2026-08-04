export function updateWeatherUI(data, isCelsius) {
    const card = document.getElementById("weather-card");
    const icon = document.getElementById("weather-icon");
    const city = document.getElementById("city-name");
    const cond = document.getElementById("conditions-text");
    const windD = document.getElementById("wind-dir");
    const windS = document.getElementById("wind-speed");

    // Icon logic
    const iconId = data.currentConditions.icon;
    icon.src = `https://raw.githubusercontent.com/visualcrossing/WeatherIcons/main/SVG/1st%20Set/${iconId}.svg`;

    // Text data
    city.textContent = data.address;
    cond.textContent = data.currentConditions.conditions;
    windD.textContent = `Wind Direction: ${data.currentConditions.winddir}°`;
    windS.textContent = `Wind Speed: ${data.currentConditions.windspeed} mph`;

    card.style.display = "block";
    renderTemperature(data.currentConditions.temp, isCelsius);
}

export function renderTemperature(tempF, isCelsius) {
    const tempSpan = document.getElementById("temp-value");
    const toggleBtn = document.getElementById("toggle-btn");

    if (isCelsius) {
        const celsius = Math.round((tempF - 32) * (5 / 9));
        tempSpan.textContent = `${celsius}°C`;
        toggleBtn.textContent = "Switch to °F";
    } else {
        tempSpan.textContent = `${Math.round(tempF)}°F`;
        toggleBtn.textContent = "Switch to °C";
    }
}