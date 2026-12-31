
const API_KEY = "f3b0778d197066e8465700b387daa747";


async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const errorMessage = document.getElementById("errorMessage");

    if (city === "") {
        errorMessage.innerText = "Please enter a city name!";
        return;
    }

    try {

        errorMessage.innerText = "Loading...";

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found!");
        }

        const data = await response.json();

        // Display city name
        document.getElementById("cityName").innerText =
            data.name + ", " + data.sys.country;

        // Display temperature
        document.getElementById("temperature").innerText =
            data.main.temp + " °C";

        // Display weather condition
        document.getElementById("description").innerText =
            data.weather[0].description;

        // Display weather icon
        document.getElementById("weatherIcon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        errorMessage.innerText = "";

    } catch (error) {

        errorMessage.innerText = error.message;

    }

}

// Search weather using Enter key
document.getElementById("cityInput").addEventListener("keypress",
    function(event) {

        if (event.key === "Enter") {
            getWeather();
        }

    }
);
