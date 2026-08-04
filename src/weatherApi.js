export async function getWeather(location) {
    const apiKey = "ST9MTREDTPAPVJT73QY28Z3FM";
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${apiKey}`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Location not found");
        return await response.json();
    } catch (error) {
        alert(error.message);
        return null;
    }
}