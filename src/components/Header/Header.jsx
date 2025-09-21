// src/components/Header/Header.jsx
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header({ showHeader }) {
  const location = useLocation()
  
  if (!showHeader) {
    return null;
  }

  return (
    <header className="header">
      <h1>Tiendas Medievales</h1>
      <nav className="nav">
        <Link 
          to="/" 
          className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
        >
          Home
        </Link>
      </nav>
    </header>
  )
}

export default Header;