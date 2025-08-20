document.getElementById("weatherForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = document.getElementById("city").value.trim();
  const weatherResult = document.getElementById("weatherResult");

  if (!city) {
    weatherResult.innerHTML = `<p style="color:red;">⚠️ Please enter a city name.</p>`;
    return;
  }

  weatherResult.innerHTML = "<p>⏳ Fetching weather...</p>";

  try {
    const response = await fetch(`/weather?city=${city}`);
    const data = await response.json();

    if (!response.ok) {
      if (response.status === 404) {
        weatherResult.innerHTML = `<p style="color:red;">❌ City not found. Try another spelling.</p>`;
      } else if (response.status === 401) {
        weatherResult.innerHTML = `<p style="color:red;">🔑 Invalid API Key. Check .env file.</p>`;
      } else {
        weatherResult.innerHTML = `<p style="color:red;">⚠️ Error: ${data.error}</p>`;
      }
      return;
    }

    // ✅ Display weather details
    weatherResult.innerHTML = `
      <div class="card">
        <h2>🌍 ${data.name}, ${data.sys.country}</h2>
        <h1>🌡️ ${data.main.temp} °C</h1>
        <p>☁️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind Speed: ${data.wind.speed} m/s</p>
      </div>
    `;
  } catch (err) {
    weatherResult.innerHTML = `<p style="color:red;">⚠️ Unable to connect to server.</p>`;
  }
});
