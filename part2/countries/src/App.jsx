import { useState, useEffect } from 'react'

import countryService from './services/countries'

import CountriesFilter from './CountriesFilter'



const App = () => {
  const [countries, setCountries] = useState([])

  const [newSearch, setNewSearch] = useState('')

  const [selectedCountry, setSelectedCountry] = useState(null)


useEffect(() => {
  countryService.getAll().then(initialCountries => {
    setCountries(initialCountries)
  })
}, [])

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
    />
  </div>
)
}

     

export default App  