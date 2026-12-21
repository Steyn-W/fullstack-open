const { test, before, after } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const config = require('../utils/config')
const assert = require('node:assert')

const api = supertest(app)

before(async () => {
  await mongoose.connect(config.MONGODB_URI, { family: 4 })
})

test('blogs are returned as json', async () => {
  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.every(blog => Object.hasOwn(blog, 'id')), true)
})

after(async () => {
  await mongoose.connection.close()
})