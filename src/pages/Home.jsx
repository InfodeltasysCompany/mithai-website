import React from 'react';
import Hero from '../components/Hero/Hero';
import Products from '../components/Products/Products';
import About from '../components/About/About';
import Testimonials from '../components/Testimonials/Testimonials';
import Contact from '../components/Contact/Contact';
import { sweetsData, testimonialsData } from '../data/sweetsData';

function Home({ addToCart }) {
  return (
    <main>
      <Hero />
      <Products sweets={sweetsData} addToCart={addToCart} />
      <About />
      <Testimonials testimonials={testimonialsData} />
      <Contact />
    </main>
  );
}

export default Home;