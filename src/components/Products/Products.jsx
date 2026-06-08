import React, { useState } from 'react';
import './Products.css';

function Products({ sweets, addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredSweets, setFilteredSweets] = useState(sweets);

  const categories = [
    { id: 1, name: "All", value: "all" },
    { id: 2, name: "Premium", value: "premium" },
    { id: 3, name: "Classic", value: "classic" }
  ];

  const filterProducts = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      setFilteredSweets(sweets);
    } else {
      const filtered = sweets.filter(sweet => sweet.category === category);
      setFilteredSweets(filtered);
    }
  };

  return (
    <section id="products" className="products-section">
      <div className="container">
        <h2 className="section-title">Our Premium Collection</h2>
        <p className="section-sub">Handcrafted with love and tradition</p>
        
        {/* Category Filter Buttons */}
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`filter-btn ${selectedCategory === cat.value ? 'active' : ''}`}
              onClick={() => filterProducts(cat.value)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredSweets.map(sweet => (
            <div key={sweet.id} className="product-card">
              <div className="product-img">
                <img 
                  src={sweet.image} 
                  alt={sweet.name}
                  className="product-image"
                  loading="lazy"
                />

                {sweet.category === "premium" && (
                  <span className="premium-badge">Premium</span>
                )}
              </div>
              <div className="product-info">
                <h3>{sweet.name}</h3>
                <p className="product-desc">{sweet.desc}</p>
                <div className="product-meta">
                  <span className="weight">⚖️ {sweet.weight}</span>
                </div>
                <div className="price-row">
                  <span className="price">{sweet.price}</span>
                  <button className="add-cart" onClick={() => addToCart()}>
                    Add to Cart +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredSweets.length === 0 && (
          <div className="no-products">
            <p>No products found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;