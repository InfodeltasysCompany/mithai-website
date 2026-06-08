import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We will get back to you soon. 🎉');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="contact-section">
      <div className="container contact-flex">
        <div className="contact-info fade-in-left">
          <h2>Get in Touch</h2>
          <p>Have questions or want to place a bulk order? We'd love to hear from you!</p>
          <div className="contact-details">
            <div><i className="fas fa-map-marker-alt"></i> 123 Sweet Street, Delhi, India</div>
            <div><i className="fas fa-phone"></i> +91 98765 43210</div>
            <div><i className="fas fa-envelope"></i> hello@mithaimahal.com</div>
          </div>
          <div className="contact-hours">
            <h4>Opening Hours</h4>
            <p>Monday - Sunday: 9:00 AM - 9:00 PM</p>
          </div>
        </div>
        <form className="contact-form fade-in-right" onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Your Name" 
            value={formData.name} 
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            required 
          />
          <input 
            type="email" 
            placeholder="Email Address" 
            value={formData.email} 
            onChange={(e) => setFormData({...formData, email: e.target.value})} 
            required 
          />
          <textarea 
            rows="4" 
            placeholder="Your Message" 
            value={formData.message} 
            onChange={(e) => setFormData({...formData, message: e.target.value})} 
            required
          ></textarea>
          <button type="submit" className="btn-gold">Send Message →</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;