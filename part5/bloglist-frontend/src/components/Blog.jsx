import { useState } from 'react'

const Blog = ({ blog, updateBlog }) => {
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
      {blog.title} {blog.author} - {blog.id}
      {visible && (
        <div>
          <div>{blog.url}</div>
          <div>{blog.likes}</div>
          <div>{blog.user.name}</div>
          <button onClick={() => updateBlog(blog)}>like</button>
        </div>
      )}
      <button onClick={toggleVisibility}>{visible ? 'hide' : 'view'}</button>
    </div>
  )
}

export default Blog