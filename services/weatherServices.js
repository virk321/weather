const axios = require('axios');

const getWeatherByCity = async (city) => {
  const apiKey = process.env.WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await axios.get(url);

  const data = response.data;

  return {
    city: data.name,
    country: data.sys.country,
    temperature: data.main.temp + "°C",
    description: data.weather[0].description,
    feels_like: data.main.feels_like + "°C",
    humidity: data.main.humidity + "%",
  };
};

module.exports = { getWeatherByCity };
