const input = document.querySelector(".input-search");
const btn = document.querySelector(".button");
const wether = document.querySelector(".wether");
const main = document.querySelector(".main");

const API_KEY = "51dbb1c7e80eb7370910cec8112e70e3"; 

const fetchWeather = async (location) => {
  try {
    if (!location) return;

    const data = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}`
    );

    if (!data.ok) throw new Error("Location not found");

    const response = await data.json();
    main.innerHTML = "";
    createUI(response);

  } catch (error) {
    main.innerHTML = `
      <h2 style="margin-top:50px;">Sorry, Location not found!</h2>
      <img src="images/404.png" style="max-width:150px;">
    `;
  }
};

const createUI = (res) => {
  const box = document.createElement("div");
  box.className = "box";

  const img = document.createElement("img");
  img.className = "imge-img";

  const temp = document.createElement("h1");
  temp.innerHTML = `${(res.main.temp - 273.15).toFixed(1)}<sup>°C</sup>`;

  const desc = document.createElement("h3");
  desc.textContent = res.weather[0].description;

  const weatherType = res.weather[0].main;
  const images = {
    Rain: "rain.png",
    Clear: "clear.png",
    Clouds: "cloud.png",
    Snow: "snow.png",
  };
  img.src = `images/${images[weatherType] || "404.png"}`;

  box.append(img, temp, desc);

  const info = document.createElement("div");
  info.className = "Humidity-wind";

  info.innerHTML = `
    <div class="Humidity">
      <i class="fa-solid fa-droplet"></i>
      <div>
        <h3>${res.main.humidity}%</h3>
        <p>Humidity</p>
      </div>
    </div>

    <div class="wind">
      <img src="images/mist.png">
      <div>
        <h3>${res.wind.speed} m/s</h3>
        <p>Wind Speed</p>
      </div>
    </div>
  `;

  main.append(box, info);
};

btn.addEventListener("click", () => {
  fetchWeather(input.value.trim());
});

fetchWeather("Delhi");