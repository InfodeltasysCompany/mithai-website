import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar({ cartCount }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">✨ Mithai Mahal</Link>
        
        <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
          <Link to="/products" onClick={() => setMobileOpen(false)}>Sweets</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          <div className="cart-icon">
            🛒 {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
        </div>
        
        <div className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)}>
          ☰
        </div>
      </div>
    </nav>
  )
}

export default Navbar