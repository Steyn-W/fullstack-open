import { useState, useEffect } from 'react'

import countryService from './services/countries'

import CountriesFilter from './CountriesFilter'



const App = () => {
  const [countries, setCountries] = useState([])

  const [newSearch, setNewSearch] = useState('')


useEffect(() => {
  countryService.getAll().then(initialCountries => {
    setCountries(initialCountries)
  })
}, [])

const handleSearchChange = (event) => {
  setNewSearch(event.target.value)
}

const filteredCountries = countries.filter(country =>
  country.name.common.toLowerCase().includes(newSearch.toLowerCase())
)

return (
  <div>
    <h2>Countries</h2>
    <CountriesFilter
      searchTerm={newSearch}
      onSearchChange={handleSearchChange}
      filteredCountries={filteredCountries}
    />
  </div>
)
}

     

export default App  