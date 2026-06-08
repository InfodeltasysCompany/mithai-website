import React from "react";
import "./Hero.css";
import Home from "../../assets/hero-mithai.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-wrapper">

        <div className="hero-left">
          <span className="hero-tag">
            ✨ Authentic Indian Sweets Since 1965
          </span>

          <h1>
            Experience the
            <span className="gradient-text"> Sweet Legacy </span>
            of India
          </h1>

          <p>
            Crafted with pure desi ghee, premium ingredients, and
            traditional recipes that have delighted generations.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Order Now
            </button>

            <button className="secondary-btn">
              View Menu
            </button>
          </div>

          <div className="hero-features">
            <div className="feature-item">
              <h3>50+</h3>
              <p>Mithai Varieties</p>
            </div>

            <div className="feature-item">
              <h3>10K+</h3>
              <p>Happy Customers</p>
            </div>

            <div className="feature-item">
              <h3>60+</h3>
              <p>Years Legacy</p>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="circle-bg"></div>

          <img
            src={Home}
            alt="Premium Mithai"
            className="hero-image"
          />

          <div className="floating-card card-1">
            🥇 Pure Desi Ghee
          </div>

          <div className="floating-card card-2">
            🚚 Same Day Delivery
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;