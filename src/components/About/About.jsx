import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about-section">
      <div className="container about-flex">
        <div className="about-text fade-in-left">
          <h2>Our Sweet Legacy</h2>
          <p>For over 5 decades, Mithai Mahal has been crafting authentic Indian sweets using time-honored recipes passed down through generations.</p>
          <p>We use only the finest ingredients - pure desi ghee, premium nuts, and natural flavors - ensuring every bite is a celebration of taste and tradition.</p>
          <button className="btn-outline">Discover Our Story →</button>
        </div>
        <div className="about-icon fade-in-right">
          <i className="fas fa-mortar-pestle"></i>
        </div>
      </div>
    </section>
  );
}

export default About;