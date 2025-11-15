import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const getCategoryIcon = (category) => {
    switch(category) {
      case 'Electronics':
        return '💻';
      case 'Clothing':
        return '👕';
      case 'Books':
        return '📚';
      default:
        return '🛍️';
    }
  };

  return (
    <div className="product-card">
      <div className="product-icon">
        {getCategoryIcon(product.category)}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <span className="product-category">{product.category}</span>
        <p className="product-price">₹{product.price.toFixed(2)}</p>
      </div>
      <button 
        className="add-to-cart-btn"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
