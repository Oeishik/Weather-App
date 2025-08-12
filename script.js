const options = {
    method: 'GET',
    headers: {
        "x-rapidapi-key": "1b1f00ddaemsh5a83ffeae897ea7p1dab59jsnb23a18815260",
        "x-rapidapi-host": "weatherapi-com.p.rapidapi.com"
    }
};

const getWeather = (city) => {
    cityName.innerHTML = city;

    fetch(`https://weatherapi-com.p.rapidapi.com/forecast.json?q=${city}&days=1`, options)
    .then(response => response.json())
    .then((data) => {
        console.log(data);

        // Current weather
        temp.innerHTML = data.current.temp_c;
        temp2.innerHTML = data.current.temp_c;
        feels_like.innerHTML = data.current.feelslike_c;

        // Humidity
        humidity.innerHTML = data.current.humidity;
        humidity2.innerHTML = data.current.humidity;

        // Min/Max temps from forecast
        Min_temp.innerHTML = data.forecast.forecastday[0].day.mintemp_c;
        Max_temp.innerHTML = data.forecast.forecastday[0].day.maxtemp_c;

        // Wind
        Wind_speed.innerHTML = data.current.wind_kph;
        Wind_speed2.innerHTML = data.current.wind_kph;
        Wind_degrees.innerHTML = data.current.wind_degree;

        // Sunrise/Sunset from forecast
        Sunrise.innerHTML = data.forecast.forecastday[0].astro.sunrise;
        Sunset.innerHTML = data.forecast.forecastday[0].astro.sunset;
    })
    .catch(err => console.error(err));
};

submit.addEventListener("click", (e) => {
    e.preventDefault();
    getWeather(city.value);
});

// Load default city on page load
getWeather("Delhi");
