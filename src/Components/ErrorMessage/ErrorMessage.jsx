import './ErrorMessage.css'

const ErrorMessage = ({ text }) => {
  return (
    <div className="error-box">
      <h3>Algo salió mal</h3>
      <p>{text}</p>
    </div>
  )
}

export default ErrorMessage
