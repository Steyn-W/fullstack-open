import { useState, useEffect } from 'react'

import Filter from './Filter'

import PersonForm from './PersonForm' 

import Persons from './Persons'

import axios from 'axios'

const App = () => {
  const [persons, setPersons] = useState([])
  
  const [newName, setNewName] = useState('')

  const [newNumber, setNewNumber] = useState('')

  const [newSearch, setNewSearch] = useState('')

  useEffect(() => {
    axios
    .get('http://localhost:3001/persons').then(response => {
      
      setPersons(response.data)})}, [])

  const handleNameChange = (event) => {
  setNewName(event.target.value)
}

const handleNumberChange = (event) => {
  setNewNumber(event.target.value)
}

const handleSearchChange = (event) => {
  setNewSearch(event.target.value)
}

const addName = (event) => {
  event.preventDefault()
  if (persons.some(person => person.name === newName)) { alert(`${newName} is already added to phonebook`) } else { 
  const nameObject = {
    name: newName,
    number: newNumber
  }

  axios
  .post('http://localhost:3001/persons', nameObject)
  .then(response => {
    setPersons(persons.concat(response.data))
    setNewName('')
    setNewNumber('')
  })
}}

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter newSearch={newSearch} handleSearchChange={handleSearchChange} />
      <h2>add a new</h2>
      <PersonForm addName={addName} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} />
      <h2>Numbers</h2>
      <Persons persons={persons} newSearch={newSearch} />
      
    </div>
  )
}

export default App