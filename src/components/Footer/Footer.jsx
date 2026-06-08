import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          <div className="footer-brand">
            <h3>✨ Mithai Mahal</h3>
            <p>Spreading Sweetness Since 1965</p>
          </div>

          <div className="footer-links">
            <a href="/">Home</a>
            <a href="/about">About Us</a>
            <a href="/products">Our Sweets</a>
            <a href="/contact">Contact</a>
          </div>

          <div className="footer-social">
            <a href="#" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>

            <a href="#" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>

            <a href="#" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>

            <a href="#" aria-label="YouTube">
              <i className="fab fa-youtube"></i>
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 Mithai Mahal. All Rights Reserved.</p>

          <p className="footer-credit">
            Crafted with ❤️ by
            <span> InfoDeltaSys Software Solutions Pvt. Ltd.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;