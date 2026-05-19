import { Link } from 'react-router-dom'
import './Home.css'
import portalImage from '../../assets/portal-rick-morty.jpg'

const Home = () => {
  return (
    <section className="home">
      <div className="home-stars"></div>
      <div className="home-glow home-glow-one"></div>
      <div className="home-glow home-glow-two"></div>

      <div className="home-info">
       

        <h1>
          Explora el universo de
          <span> Rick and Morty</span>
        </h1>

        <p>
          Consulta personajes desde la API pública, visualiza su información en tarjetas,
          filtra por especie y navega entre vistas usando React Router.
        </p>

        <div className="home-buttons">
          <Link to="/personajes" className="home-btn primary">
            Ver personajes
          </Link>

          <Link to="/especies" className="home-btn secondary">
            Filtrar especies
          </Link>
        </div>

        <div className="home-data">
          <div>
            <strong>826+</strong>
            <small>Personajes</small>
          </div>

          <div>
            <strong>React</strong>
            <small>SPA</small>
          </div>

          <div>
            <strong>API</strong>
            <small>REST</small>
          </div>
        </div>
      </div>

      <div className="home-image-zone">
        <div className="portal-ring"></div>

        <div className="home-image-card">
          <img src={portalImage} alt="Rick and Morty" />

          <div className="dimension-box">
            <span>Dimensión</span>
            <strong>C-137</strong>
          </div>
        </div>

        <div className="bubble bubble-one">Human</div>
        <div className="bubble bubble-two">Alien</div>
        <div className="bubble bubble-three">Robot</div>
        <div className="bubble bubble-four">Mythological</div>
      </div>
    </section>
  )
}

export default Home