const { test, describe } = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list_helper')

test('dummy returns one', () => {
  const blogs = []

  const result = listHelper.dummy(blogs)
  assert.strictEqual(result, 1)
})

describe('total likes', () => {
  test('of empty list is zero', () => {
    const blogs = []
    const result = listHelper.totalLikes(blogs)
    assert.strictEqual(result, 0)
  })

  test('when list has only one blog equals the likes of that', () => {
    const blogs = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/cis353/GoToStatementConsideredHarmful.html',
        likes: 5
      }
    ]
    

    const result = listHelper.totalLikes(blogs)
    assert.strictEqual(result, 5)
  })

  test('of a bigger list is calculated right', () => {
    const blogs = [
      {
        _id: '5a422a851b54a676234d17f7',
        title: 'React patterns',    
        author: 'John Doe',
        url: 'http://example.com/react-patterns',
        likes: 7
      },
        {
          _id: '5a422aa71b54a676234d17f9',
          title: 'Python for Data Analysis',
          author: 'Wes McKinney',
          url: 'https://pydata.org/',
          likes: 10
        }
      ]

    const result = listHelper.totalLikes(blogs)
    assert.strictEqual(result, 17)
  })
})

describe('favorite blog', () => {
  test('of empty list is null', () => {
    const blogs = []
    const result = listHelper.favoriteBlog(blogs)
    assert.strictEqual(result, null)
  })

  test('when list has only one blog is that blog', () => {
    const blogs = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/cis353/GoToStatementConsideredHarmful.html',
        likes: 5
      }
    ]

    const result = listHelper.favoriteBlog(blogs)
    assert.deepStrictEqual(result, blogs[0])
  })

  test('of a bigger list is the blog with the most likes', () => {
    const blogs = [
      {
        _id: '5a422a851b54a676234d17f7',
        title: 'React patterns',
        author: 'John Doe',
        url: 'http://example.com/react-patterns',
        likes: 7
      },
      {
        _id: '5a422aa71b54a676234d17f9',
        title: 'Python for Data Analysis',
        author: 'Wes McKinney',
        url: 'https://pydata.org/',
        likes: 10
      }
    ]

    const result = listHelper.favoriteBlog(blogs)
    assert.deepStrictEqual(result, blogs[1])
  })
})

describe('most blogs', () => {
  test('of empty list is null', () => {
    const blogs = []
    const result = listHelper.mostBlogs(blogs)
    assert.strictEqual(result, null)
  })

  test('when list has only one blog is that author with 1 blog', () => {
    const blogs = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/cis353/GoToStatementConsideredHarmful.html',
        likes: 5
      }
    ]

    const result = listHelper.mostBlogs(blogs)
    assert.deepStrictEqual(result, {
      author: 'Edsger W. Dijkstra',
      blogs: 1
    })
  })

  test('of a bigger list is the author with the most blogs', () => {
    const blogs = [
      {
        _id: '5a422a851b54a676234d17f7',
        title: 'React patterns',    
        author: 'John Doe',
        url: 'http://example.com/react-patterns',
        likes: 7
        },
        {
            _id: '5a422aa71b54a676234d17f9',
            title: 'Python for Data Analysis',  
            author: 'Wes McKinney',
            url: 'https://pydata.org/',
            likes: 10
          },
        {
          _id: '5a422aa71b54a676234d17f10',
          title: 'JavaScript: The Good Parts',
          author: 'John Doe',
          url: 'http://example.com/javascript-the-good-parts',
          likes: 15
        }
    ]

    const result = listHelper.mostBlogs(blogs)
    assert.deepStrictEqual(result, {
      author: 'John Doe',
      blogs: 2
       })
    })

})

describe('most likes', () => {
  test('of empty list is null', () => {
    const blogs = []
    const result = listHelper.mostLikes(blogs)
    assert.strictEqual(result, null)
  })

  test('when list has only one blog is that author with the most likes', () => {
    const blogs = [
      {
        _id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/cis353/GoToStatementConsideredHarmful.html',
        likes: 5
      }
    ]

    const result = listHelper.mostLikes(blogs)
    assert.deepStrictEqual(result, {
      author: 'Edsger W. Dijkstra',
      likes: 5
    })
  })

  test('of a bigger list is the author with the most likes', () => {
    const blogs = [
      {
        _id: '5a422a851b54a676234d17f7',
        title: 'React patterns',
        author: 'John Doe',
        url: 'http://example.com/react-patterns',
        likes: 7
      },
      {
        _id: '5a422aa71b54a676234d17f9',
        title: 'Python for Data Analysis',
        author: 'Wes McKinney',
        url: 'https://pydata.org/',
        likes: 10
      },
      {
        _id: '5a422aa71b54a676234d17f10',
        title: 'JavaScript: The Good Parts',
        author: 'John Doe',
        url: 'http://example.com/javascript-the-good-parts',
        likes: 15
      }
    ]

    const result = listHelper.mostLikes(blogs)
    assert.deepStrictEqual(result, {
      author: 'John Doe',
      likes: 22
    })
  })
})
