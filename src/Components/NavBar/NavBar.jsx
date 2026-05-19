import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './NavBar.css'

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className={`navbar ${isOpen ? 'open' : 'closed'}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="nav-header">
        <span>{isOpen ? 'Menú principal' : '☰'}</span>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Inicio</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/personajes" className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="nav-icon">👽</span>
            <span className="nav-text">Personajes</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/especies" className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="nav-icon">🧬</span>
            <span className="nav-text">Especies</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
