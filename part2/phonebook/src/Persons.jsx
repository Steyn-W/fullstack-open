const Persons = (props) => {
    return (
        <ul>
            {props.persons.filter(person =>
                person.name.toLowerCase().includes(props.newSearch.toLowerCase())
            ).map(person =>
                <li key={person.name}> {person.name} {person.number} <button onClick={() => props.deletePerson(person._id)}>delete</button></li>
            )}
      </ul>)}

export default Persons