import { useState, useEffect } from 'react'

import countryService from './services/countries'

import CountriesFilter from './CountriesFilter'

import getWeather from './services/weather'

import Weather from './WeatherDisplay'



const App = () => {
  const [countries, setCountries] = useState([])

  const [newSearch, setNewSearch] = useState('')

  const [selectedCountry, setSelectedCountry] = useState(null)

  const [weatherData, setWeatherData] = useState(null)


useEffect(() => {
  countryService.getAll().then(initialCountries => {
    setCountries(initialCountries)
  })
}, [])

useEffect(() => {
  if (selectedCountry) {
    const country = countries.find(country => country.cca3 === selectedCountry)
    if (country && country.capital && country.capital.length > 0) {
      const capitalCity = country.capital[0]
      getWeather(capitalCity).then(data => {
        setWeatherData(data)
        console.log(data)
      })
    }
  }
}, [selectedCountry, countries])

const handleSearchChange = (event) => {
  setNewSearch(event.target.value)
  setSelectedCountry(null) // Reset selected country when search term changes
  
}

const filteredCountries = countries.filter(country =>
  country.name.common.toLowerCase().includes(newSearch.toLowerCase())
)

const countryToShow = countries.find(country => country.cca3 === selectedCountry)

return (
  <div>
    <h2>Countries</h2>
    <CountriesFilter
      searchTerm={newSearch}
      onSearchChange={handleSearchChange}
      filteredCountries={filteredCountries}
      selectedCountry={selectedCountry}
      onSelectCountry={setSelectedCountry}
      countryToShow={countryToShow}
      weatherData={weatherData}
    />
    
  </div>
)
}

     

export default App  