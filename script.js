const apiKey = "YOUR_API_KEY"; // 🔴 Put your API key here
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status === 404) {
    document.getElementById("error").style.display = "block";
    document.getElementById("weather").style.display = "none";
  } else {
    const data = await response.json();

    document.getElementById("city").innerHTML = data.name;
    document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.getElementById("desc").innerHTML = data.weather[0].description;

    document.getElementById("weather").style.display = "block";
    document.getElementById("error").style.display = "none";
  }
}