import React, { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
      alert("لطفاً ابتدا وارد شوید.");
      return;
    }

    fetch('http://localhost:8000/api/products/', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    })
      .then((res) => {
        if (res.status === 401) {
          alert("دسترسی غیرمجاز. لطفاً دوباره وارد شوید.");
          return [];
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error("خطا در دریافت محصولات:", error);
      });
  }, []);

  return (
    <div className="products-page">
      <h2>لیست محصولات</h2>
      <div className="products-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              contact={product.contact}
              image={product.image}
            />
          ))
        ) : (
          <p>هیچ محصولی یافت نشد.</p>
        )}
      </div>
    </div>
  );
};

export default Products;
