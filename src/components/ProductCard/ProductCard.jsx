import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, theme = 'default', onAddToCart }) => {
  return (
    <div className={`product-card ${theme}-card`}>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price} {product.currency}</p>
      {product.description && (
        <p className="product-description">{product.description}</p>
      )}
      <button 
        className={`add-btn ${theme}-btn`}
        onClick={() => onAddToCart(product)}
      >
        Agregar a Carreta
      </button>
      
      {/* Elementos de chispas solo para herrería */}
      {theme === 'herreria' && (
        <div className="sparks-container">
          <div className="spark spark-1"></div>
          <div className="spark spark-2"></div>
          <div className="spark spark-3"></div>
        </div>
      )}
    </div>
  );
};

export default ProductCard;