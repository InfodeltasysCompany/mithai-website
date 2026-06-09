import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import Logo from "../../assets/logo.png";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="brand">
          <img
            src={Logo}
            alt="Shree Hari Om Sweets & Jalpan"
            className="logo"
          />

          <div className="brand-text">
            <h2>Shree Hari Om</h2>
            <span>Sweets & Jalpan</span>
          </div>
        </Link>

        <nav className={`nav-links ${mobileOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMobileOpen(false)}>
            Home
          </Link>

          <Link to="/about" onClick={() => setMobileOpen(false)}>
            About
          </Link>

          <Link to="/products" onClick={() => setMobileOpen(false)}>
            Our Sweets
          </Link>

          <Link to="/contact" onClick={() => setMobileOpen(false)}>
            Contact
          </Link>

          <button className="order-btn">
            Order Now
          </button>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          ☰
        </button>

      </div>
    </header>
  );
}

export default Navbar;