import Weather from './WeatherDisplay.jsx'

const CountriesFilter = (props) => {
  return (
    <div>
      <label>Find countries </label>
      <input value={props.searchTerm} onChange={props.onSearchChange} />

      {props.filteredCountries.length > 10 && props.searchTerm.length > 0
        ? <p>Too many matches, specify another filter</p>
        : props.filteredCountries.length === 1 || props.countryToShow
          ? <div>
              <h2>{props.countryToShow ? props.countryToShow.name.common : props.filteredCountries[0].name.common}</h2>
              <p>Capital: {props.countryToShow ? props.countryToShow.capital.join(', ') : props.filteredCountries[0].capital.join(', ')}</p>
              <p>Area: {props.countryToShow ? props.countryToShow.area : props.filteredCountries[0].area} km²</p>

              <h3>Languages:</h3>
              <ul>
                {Object.values(props.countryToShow ? props.countryToShow.languages : props.filteredCountries[0].languages).map((language, index) => (
                  <li key={index}>{language}</li>
                ))}
              </ul>

              <img src={props.countryToShow ? props.countryToShow.flags.png : props.filteredCountries[0].flags.png} alt={`Flag of ${props.countryToShow ? props.countryToShow.name.common : props.filteredCountries[0].name.common}`} />
            <Weather weatherData={props.weatherData} />
            </div>
          : props.filteredCountries.length > 1 && props.searchTerm.length > 0
            ? <ul>
                {props.filteredCountries.map(country => (
                  <li key={country.cca3}>{country.name.common}
                  <button onClick={() => props.onSelectCountry(country.cca3)}>Show</button>
                  </li>
                ))}
              </ul>
            : null
      }
      
    </div>
  )
}

export default CountriesFilter
