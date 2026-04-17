import './Navbar.css'
import { useNavigate } from 'react-router-dom'

export const Navbar = () => {
  const navigate = useNavigate()

  return (
    <nav className="navbar">
      <a href="#home" className="navbar__brand">
        <span className="navbar__brand-icon" aria-hidden="true">
          🍽️
        </span>
        Bistro
      </a>

      <input id="navbar-toggle" className="navbar__toggle" type="checkbox" aria-label="Abrir menú" />
      <label htmlFor="navbar-toggle" className="navbar__burger" aria-hidden="true">
        <span />
        <span />
        <span />
      </label>

      <div className="navbar__menu">
        <ul className="navbar__links">
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/') }}>Home</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/menu') }}>Menu</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/about') }}>About</a>
          </li>
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate('/contact') }}>Contact</a>
          </li>
        </ul>

        <div className="navbar__actions">
          <a href="#order" className="button--buy">
            Buy now
          </a>

          <a href="#cart" className="navbar__cart" aria-label="Shopping cart">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6H4a1 1 0 0 0 0 2h1.18l1.6 8.01c.08.45.48.78.94.78h8.56c.47 0 .86-.33.94-.78L19.82 8H6zm2.5 11a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm7 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" fill="currentColor"/>
            </svg>
          </a>

          <a href="#locations" className="button--location">
            See locations
          </a>
        </div>
      </div>
    </nav>
  )
}
