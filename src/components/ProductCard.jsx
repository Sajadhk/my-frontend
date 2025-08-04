import React from 'react';
import './ProductCard.css';

const ProductCard = ({ title, price, image, contact }) => {
  return (
    <div className="product-card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>قیمت: {price.toLocaleString()} تومان</p>
      <p>تماس: {contact}</p>
    </div>
  );
};

export default ProductCard;
