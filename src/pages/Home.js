import React, { useState } from 'react';
import ProductList from '../components/ProductList';
import '../styles/Home.css';

/**
 * Home Page
 * Displays all products available for purchase
 */
const Home = () => {
  // Dummy products data with high-quality images
  const [products] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 2999,
      image: 'https://placeimg.com/300/300/tech?t=1',
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 4999,
      image: 'https://placeimg.com/300/300/tech?t=2',
    },
    {
      id: 3,
      name: 'USB-C Cable',
      price: 599,
      image: 'https://placeimg.com/300/300/tech?t=3',
    },
    {
      id: 4,
      name: 'Phone Case',
      price: 499,
      image: 'https://placeimg.com/300/300/tech?t=4',
    },
    {
      id: 5,
      name: 'Screen Protector',
      price: 299,
      image: 'https://placeimg.com/300/300/tech?t=5',
    },
    {
      id: 6,
      name: 'Phone Stand',
      price: 799,
      image: 'https://placeimg.com/300/300/tech?t=6',
    },
    {
      id: 7,
      name: 'Wireless Charger',
      price: 1299,
      image: 'https://placeimg.com/300/300/tech?t=7',
    },
    {
      id: 8,
      name: 'Power Bank',
      price: 1999,
      image: 'https://placeimg.com/300/300/tech?t=8',
    },
  ]);

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Welcome to ShopHub</h1>
        <p>Discover amazing deals on gadgets and accessories</p>
      </div>
      <ProductList products={products} />
    </div>
  );
};

export default Home;
