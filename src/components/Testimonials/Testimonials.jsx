import React from 'react';
import './Testimonials.css';

function Testimonials({ testimonials }) {
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonial-grid">
          {testimonials.map(t => (
            <div key={t.id} className="testimonial-card scale-in">
              <div className="testimonial-header">
                <img 
                  src={t.image} 
                  alt={t.name}
                  className="testimonial-avatar"
                  loading="lazy"
                />
                <div className="quote-icon">"</div>
              </div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>{t.location}</span>
              </div>
              <div className="rating">★★★★★</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;