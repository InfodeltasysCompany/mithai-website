import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="container about-flex">

        <div className="about-text">
          <span className="about-tag">
            Since Generations
          </span>

          <h2>Authentic Taste of Banaras</h2>

          <p>
            At <strong>Shree Hari Om Jalpan</strong>, we bring the
            authentic flavors of Banaras to your plate. From crispy
            morning kachoris to freshly prepared jalebis, every item
            is crafted with traditional recipes and the finest
            ingredients.
          </p>

          <p>
            Located in the heart of Chowk, Varanasi, our shop has
            become a favorite destination for locals and visitors
            seeking genuine taste, freshness, and quality.
          </p>

          <p>
            Whether it's breakfast, evening snacks, or special
            occasions, we are committed to serving delicious food
            prepared with care, purity, and passion.
          </p>

          <button className="btn-outline">
            Explore Our Menu →
          </button>
        </div>

        <div className="about-image">
          <div className="food-card">
            <div className="food-item">🥨</div>
            <h3>Fresh Jalebi</h3>
          </div>

          <div className="food-card">
            <div className="food-item">🥟</div>
            <h3>Hot Samosa</h3>
          </div>

          <div className="food-card">
            <div className="food-item">🍛</div>
            <h3>Kachori Sabzi</h3>
          </div>

          <div className="food-card">
            <div className="food-item">☕</div>
            <h3>Evening Snacks</h3>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;