import { Link } from 'react-router-dom'
import './NotFoundPage.css'

const NotFoundPage = () => {
  return (
    <section className="notfound-container">
      <div className="notfound-content">
        <div className="notfound-portal">404</div>
        <h1>Página no encontrada</h1>
        <p>La ruta que intentas visitar no existe dentro de esta aplicación.</p>
        <Link className="btn btn-primary" to="/">Volver al inicio</Link>
      </div>
    </section>
  )
}

export default NotFoundPage
