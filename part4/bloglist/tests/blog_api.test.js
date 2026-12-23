const { test, before, after } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const config = require('../utils/config')
const assert = require('node:assert')
const Blog = require('../models/blog')

const api = supertest(app)

let token = null

before(async () => {
  await mongoose.connect(config.MONGODB_URI, { family: 4 })

   const newUser = {
    username: 'testuser88',
    name: 'Test User',
    password: 'password123'
    }

    await api
    .post('/api/users')
    .send(newUser)
    .expect(201)
    .expect('Content-Type', /application\/json/)

    const loginResponse = await api
    .post('/api/login')
    .send({
    username: newUser.username,
    password: newUser.password
    })

    token = loginResponse.body.token

})

test('blogs are returned as json', async () => {
  const response = await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.every(blog => Object.hasOwn(blog, 'id')), true)
})


test('a valid blog can be added', async () => {
  const blogsAtStart = await Blog.find({})
  const initialLength = blogsAtStart.length
  const newBlog = {
    title: 'Test Blog',
    author: 'Test Author',
    url: 'https://test-url.com',
    likes: 5
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await Blog.find({})
  assert.strictEqual(blogsAtEnd.length, initialLength + 1)
})

test('blog without likes defaults to 0', async () => {
  const newBlog = {
    title: 'Test Blog Without Likes',
    author: 'Test Author',
    url: 'https://test-url.com'
  }

  const response = await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  assert.strictEqual(response.body.likes, 0)
})

test('blog without title returns 400', async () => {
  const newBlog = {
    author: 'Test Author',
    url: 'https://test-url.com',
    likes: 5
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(400)
})

test('blog without url returns 400', async () => {
  const newBlog = {
    title: 'Test Blog Without URL',
    author: 'Test Author',
    likes: 5
  }

  await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(400)
})

test('a blog can be deleted', async () => {
  const newBlog = {
    title: 'Test Blog to Delete',
    author: 'Test Author',
    url: 'https://test-url.com',
    likes: 5
  }

  const blog = await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  await api
    .delete(`/api/blogs/${blog.body.id}`)
    .set('Authorization', `Bearer ${token}`)
    .expect(204)

  const deletedBlog = await Blog.findById(blog.body.id)
  assert.strictEqual(deletedBlog, null)
})

test('a blogs likes can be updated', async () => {
  const newBlog = {
    title: 'Test Blog to Delete',
    author: 'Test Author',
    url: 'https://test-url.com',
    likes: 5
  }

  const blog = await api
    .post('/api/blogs')
    .set('Authorization', `Bearer ${token}`)
    .send(newBlog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  await api
    .put(`/api/blogs/${blog.body.id}`)
    .send({ likes: 10 })
    .expect(200)

  const updatedBlog = await Blog.findById(blog.body.id)
  assert.strictEqual(updatedBlog.likes, 10)
})

test('adding a blog without a token returns 401', async () => {
  const blogsAtStart = await Blog.find({})
  const initialLength = blogsAtStart.length

  const newBlog = {
    title: 'Test Blog',
    author: 'Test Author',
    url: 'https://test-url.com',
    likes: 5
  }

  await api
    .post('/api/blogs')
    .send(newBlog)
    .expect(401)
    .expect('Content-Type', /application\/json/)

  const blogsAtEnd = await Blog.find({})
  assert.strictEqual(blogsAtEnd.length, initialLength)
})

after(async () => {
  await mongoose.connection.close()
})