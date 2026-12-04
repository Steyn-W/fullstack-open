
const CountriesFilter = (props) => {
  return (
    <div>
      <label>Find countries </label>
      <input value={props.searchTerm} onChange={props.onSearchChange} />

      {props.filteredCountries.length > 10 && props.searchTerm.length > 0
        ? <p>Too many matches, specify another filter</p>
        : props.filteredCountries.length === 1 && props.searchTerm.length > 0
          ? <div>
              <h2>{props.filteredCountries[0].name.common}</h2>
              <p>Capital: {props.filteredCountries[0].capital.join(', ')}</p>
              <p>Area: {props.filteredCountries[0].area} km²</p>

              <h3>Languages:</h3>
              <ul>
                {Object.values(props.filteredCountries[0].languages).map((language, index) => (
                  <li key={index}>{language}</li>
                ))}
              </ul>

              <img src={props.filteredCountries[0].flags.png} alt={`Flag of ${props.filteredCountries[0].name.common}`} />
            </div>
          : props.filteredCountries.length > 1 && props.searchTerm.length > 0
            ? <ul>
                {props.filteredCountries.map(country => (
                  <li key={country.cca3}>{country.name.common}</li>
                ))}
              </ul>
            : null
      }
    </div>
  )
}

export default CountriesFilter
