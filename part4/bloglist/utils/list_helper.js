const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  const reducer = (sum, item) => {
    return sum + item.likes
  }

  return blogs.reduce(reducer, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  return blogs.reduce((favorite, current) => {
    return current.likes > favorite.likes ? current : favorite
  }, blogs[0])

}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }
    const authorCounts = {}
    blogs.forEach(blog => {
      authorCounts[blog.author] = (authorCounts[blog.author] || 0) + 1
    })
    const maxBlogs = Math.max(...Object.values(authorCounts))
    const authorWithMostBlogs = Object.keys(authorCounts).find(author => authorCounts[author] === maxBlogs)
    return {
      author: authorWithMostBlogs,
      blogs: authorCounts[authorWithMostBlogs]
    }
  }

const mostLikes = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const authorLikes = {}
  blogs.forEach(blog => {
    authorLikes[blog.author] = (authorLikes[blog.author] || 0) + blog.likes
  })

  const maxLikes = Math.max(...Object.values(authorLikes))
  const authorWithMostLikes = Object.keys(authorLikes).find(author => authorLikes[author] === maxLikes)

  return {
    author: authorWithMostLikes,
    likes: authorLikes[authorWithMostLikes]
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}   
  
