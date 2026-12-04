const Weather = ({ weatherData }) => {
  if (!weatherData) {
    return <div>Loading weather data...</div>
  }

  return (
    <div>
      <h3>Weather in {weatherData.name}</h3>
      <p>Temperature: {weatherData.main.temp}°C</p>
      <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`} alt="Weather icon" />
      <p>Wind Speed: {weatherData.wind.speed} m/s</p>
    </div>
  )
}

export default Weather