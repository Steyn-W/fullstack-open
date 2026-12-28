import { useState } from 'react'

const Blog = ({ blog, updateBlog, deleteBlog, user }) => {
  const [visible, setVisible] = useState(false)


  const toggleVisibility = () => {
    setVisible(!visible)
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle}>
      {blog.title} {blog.author} 
      {visible && (
        <div>
          <div>{blog.url}</div>
          <div>{blog.likes}</div>
          <div>{blog.user?.name || 'Unknown user'}</div>
          <button onClick={() => updateBlog(blog)}>like</button>
          {blog.user?.username === user.username &&
            <button onClick={() => deleteBlog(blog)}>delete</button>
          }
        </div>
      )}
      <button onClick={toggleVisibility}>{visible ? 'hide' : 'view'}</button>
    </div>
  )
}

export default Blog