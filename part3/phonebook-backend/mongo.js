const mongoose = require('mongoose')
mongoose.set('strictQuery', false)



const password = process.argv[2]
const name = process.argv[3]
const number = process.argv[4]

const url = `mongodb+srv://thisistherealwian_db_user:${encodeURIComponent(password)}@phonebook.kztbuim.mongodb.net/phonebook?retryWrites=true&w=majority`

const phonebookSchema = new mongoose.Schema({
  name: String,
  number: String,
})
const Person = mongoose.model('Person', phonebookSchema)

mongoose.connect(url)
  .then(() => {
    console.log('connected to MongoDB')
if (name) {
const person = new Person({
  name: name,
  number: number
})

person.save().then(result => {
  console.log(`added ${name} number ${number} to phonebook`)
  mongoose.connection.close()
})
} else {


Person.find({}).then(result => {
  console.log('phonebook:')
  result.forEach(person => {
    console.log(`${person.name} ${person.number}`)
  })
  mongoose.connection.close()
})
}

})


