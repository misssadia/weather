async function getWeather() {
  const city = document.getElementById("city-input").value;
  const apiKey = "90442408c71d0c6e3b3952e0149d0f89";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const weatherDiv = document.getElementById("weather-result");

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod != 200) {
      weatherDiv.innerHTML = `<p style="color:red;">${data.message}</p>`;
      return;
    }

    weatherDiv.innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
      <h2>${data.main.temp}°C</h2>
      <p>${data.weather[0].description}</p>
      <p>Humidity: ${data.main.humidity}%</p>
      <p>Wind: ${data.wind.speed} m/s</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `<p style="color:red;">Network Error. Check your connection.</p>`;
  }
}
