const apiKey = "5bb6e277006f5ae43dc7ae47134bdf49";

function getWeather() {
    let city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(response => response.json())
        .then(data => {

            // ❌ If API returns error
            if (data.cod !== 200) {
                alert(data.message);   // shows real error from OpenWeather
                return;
            }

            // ✅ If success
            document.getElementById("location").innerText = data.name + ", " + data.sys.country;
            document.getElementById("temp").innerText = "🌡 Temperature: " + data.main.temp + "°C";
            document.getElementById("desc").innerText = "☁ Weather: " + data.weather[0].description;
            document.getElementById("humidity").innerText = "💧 Humidity: " + data.main.humidity + "%";
            document.getElementById("wind").innerText = "🌬 Wind: " + data.wind.speed + " km/h";
        })
        .catch(error => {
            alert("Network error");
            console.log(error);
        });
}

