import { useState, useEffect } from 'react'

import Filter from './Filter'

import PersonForm from './PersonForm' 

import Persons from './Persons'

import personService from './services/persons'

import Notification from './Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  
  const [notification, setNotification] = useState(null)

  const [notificationType, setNotificationType] = useState('success')

  const [newName, setNewName] = useState('')

  const [newNumber, setNewNumber] = useState('')

  const [newSearch, setNewSearch] = useState('')

  useEffect(() => {
    personService.getAll().then(initialPersons => {
      setPersons(initialPersons)
    })
  }, [])
      
      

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
  const existingPerson = persons.find(person => person.name === newName)
  if (existingPerson) {
    if (window.confirm(`${newName} is already added to phonebook`)) {
      const updatedPerson = { ...existingPerson, number: newNumber }
      personService.update(existingPerson._id, updatedPerson).then(response => {
        setPersons(persons.map(person => person._id === existingPerson._id ? response : person))
        setNotification(
          `Updated ${newName}'s number`
        )
        setNotificationType('success')
        setNewName('')
        setNewNumber('')
        setTimeout(() => {
          setNotification(null)
        }, 5000)
      })
      .catch(() => {
        setNotification(
          `Information of ${newName} has already been removed from server`
        )
        setNotificationType('error')
        setPersons(persons.filter(person => person._id !== existingPerson._id))
        setTimeout(() => {
          setNotification(null)
        }, 5000)
        
    
  })
    }
  } else {
    const nameObject = {
      name: newName,
      number: newNumber
    }

  personService.create(nameObject).then(response => {
    setPersons(persons.concat(response))
    setNotification(
          `Added ${newName}`
        )
    setNotificationType('success')
    setNewName('')
    setNewNumber('')
    setTimeout(() => {
          setNotification(null)
        }, 5000)
  })
  .catch(error => {
    setNotification(
      `Error: ${error.response.data.error}`
    )
    setNotificationType('error')
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  })
  
        
}}

const deletePerson = (id) => {
  if (window.confirm('Are you sure you want to delete this person?')) {
  personService.remove(id).then(() => {
    setPersons(persons.filter(person => person._id !== id))
  })
}
}


  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={notification} type={notificationType} />
      <Filter newSearch={newSearch} handleSearchChange={handleSearchChange} />
      <h2>add a new</h2>
      <PersonForm addName={addName} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange} />
      <h2>Numbers</h2>
      <Persons persons={persons} newSearch={newSearch} deletePerson={deletePerson} />
      
    </div>

  )
}

export default App