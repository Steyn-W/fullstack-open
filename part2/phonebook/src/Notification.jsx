const Notification = ({ message }) => {
  const notificationStyle = {
    color: 'green',
    fontSize: 20,
    margin: 20,
    padding: 10,
    borderStyle: 'solid',
    borderRadius: 5,
    borderColor: 'green',
  }
  if (message === null) {
    return null
  }

  return (
    <div style={notificationStyle}>
      {message}
    </div>
  )
}

export default Notification