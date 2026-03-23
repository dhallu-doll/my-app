import React from 'react';
import ProductCard from './ProductCard';
import '../styles/ProductList.css';

/**
 * ProductList Component
 * Displays all products in a responsive grid
 */
const ProductList = ({ products }) => {
  return (
    <div className="products-container">
      <h2 className="products-title">Featured Products</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
