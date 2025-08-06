async function getWeather() {
  const location = document.getElementById("locationInput").value.trim();
  const resultDiv = document.getElementById("result");

  if (!location) {
    resultDiv.innerHTML = "<p>Please enter a location!</p>";
    return;
  }

  const apiKey = "bdfcc3f469aa45ab8fc184254250508";
  const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Location not found");

    const data = await response.json();

    const tempC = data.current.temp_c;
    const condition = data.current.condition.text;
    const icon = data.current.condition.icon;

    resultDiv.innerHTML = `
      <p><strong>Location:</strong> ${data.location.name}, ${data.location.country}</p>
      <p><strong>Temperature:</strong> ${tempC} °C</p>
      <p><strong>Condition:</strong> ${condition}</p>
      <img src="${icon}" alt="Weather icon">
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}
