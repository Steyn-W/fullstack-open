const Notification = ({ message, type }) => {
  const successStyle = {
      color: 'green',
      fontSize: 20,
      margin: 20,
      padding: 10,
      borderStyle: 'solid',
      borderRadius: 5,
      borderColor: 'green',
    } 
  

  const errorStyle = {
    color: 'red',
    fontSize: 20,
    margin: 20,
    padding: 10,
    borderStyle: 'solid',
    borderRadius: 5,
    borderColor: 'red',
  }

  if (message === null) {
    return null
  }

  return (
    <div style={type === 'success' ? successStyle : errorStyle} >
      {message}
    </div>
  )
}

export default Notification