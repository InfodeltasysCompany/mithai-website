import React from 'react';
import Products from '../components/Products/Products';
import { sweetsData } from '../data/sweetsData';

function ProductsPage({ addToCart }) {
  return (
    <div>
      <Products sweets={sweetsData} addToCart={addToCart} />
    </div>
  );
}

export default ProductsPage;