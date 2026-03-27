const apiKey = "a8ba0fab44df4cc7af9210819262703";
// https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search");
const country = document.getElementById("country");
const temp = document.getElementById("temp");
const otherData = document.getElementById("otherData");

async function getWeather() {
  const response = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${cityInput.value}`,
  );

  const data = await response.json();

  if (data.error) {
    document.getElementById("errors").innerHTML =
      `Status: ${data.error.message}`;
    temp.innerHTML = `0C | 0F`;
    country.innerHTML = `Unknown Details`;
  } else {
    document.getElementById("errors").innerHTML =
      "Status: No Errors! Success....";
    console.log(data);
    temp.innerHTML = `${data.current.temp_c}C | ${data.current.temp_f}F`;
    country.innerHTML = `${data.location.country} - ${data.location.tz_id}`;
    otherData.innerHTML = `{ Wind:${data.current.wind_mph}m/h OR ${data.current.wind_kph}km/h }`;
  }
}
searchBtn.addEventListener("click", () => {
  getWeather();
});
