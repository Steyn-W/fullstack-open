const { test, before, after, beforeEach } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const config = require('../utils/config')
const assert = require('node:assert')
const User = require('../models/user')

const api = supertest(app)

before(async () => {
  await mongoose.connect(config.MONGODB_URI, { family: 4 })
})

beforeEach(async () => {
  await User.deleteMany({})
})

test( 'a user with a short username is not created', async () => {
  const usersAtStart = await User.find({})
  const initialLength = usersAtStart.length
  const newUser = {
    username: 'Te',
    name: 'Test Name',
    password: '1234567'
    
  }

  const response = await api
    .post('/api/users')
    .send(newUser)
    .expect(400)
    .expect('Content-Type', /application\/json/)

    assert.ok(response.body.error)

  const usersAtEnd = await User.find({})
  assert.strictEqual(usersAtEnd.length, initialLength)
})

test( 'a user with a short password is not created', async () => {
  const usersAtStart = await User.find({})
  const initialLength = usersAtStart.length
  const newUser = {
    username: 'Test',
    name: 'Test Name',
    password: '12'
    
  }

  const response = await api
    .post('/api/users')
    .send(newUser)
    .expect(400)
    .expect('Content-Type', /application\/json/)

    assert.ok(response.body.error)

  const usersAtEnd = await User.find({})
  assert.strictEqual(usersAtEnd.length, initialLength)
})

test('duplicate user', async () => {
 

  const newUser = {
    username: 'testuser',
    name: 'Test User',
    password: 'password123'
  }

  await api
    .post('/api/users')
    .send(newUser)
    .expect(201)

  const duplicateUsername = {
    username: 'testuser',
    name: 'Test User1',
    password: 'password1234'
  }

  const response = await api
    .post('/api/users')
    .send(duplicateUsername)
    .expect(400)
    .expect('Content-Type', /application\/json/)

    assert.ok(response.body.error)

  const usersAtEnd = await User.find({})
  assert.strictEqual(usersAtEnd.length, 1)
})

after(async () => {
  await mongoose.connection.close()
})