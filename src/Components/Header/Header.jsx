import './Header.css'
import logoRickMorty from '../../assets/logo-rick-morty.png'

const Header = () => {
  return (
    <header className="header">
      <div className="header-stars"></div>
      <div className="header-planet"></div>
      <div className="header-portal"></div>

      <div className="header-content">
        <div className="header-logo-box">
          <img src={logoRickMorty} alt="Logo Rick and Morty" className="header-logo-img" />
        </div>

        <div className="header-text">
          <span className="header-subtitle">Aplicación web en React</span>
          <h1>Rick and Morty API</h1>
          <p>
            Explora personajes, especies y dimensiones consumiendo una API REST pública.
          </p>
        </div>
      </div>
    </header>
  )
}

export default Header