import axios from 'axios'

const apiKey = import.meta.env.VITE_WEATHER_API_KEY

const getWeather = (city) => {
  const baseUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

export default getWeather