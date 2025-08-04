import React, { useEffect, useState } from 'react';
import EditProductForm from './EditProductForm';  // فرض بر این که در همان فولدر است
import './MyProducts.css';

const MyProducts = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  // گرفتن محصولات کاربر لاگین‌شده
  const fetchProducts = () => {
    const token = localStorage.getItem('token');

    fetch('http://localhost:8000/api/my-products/', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => {
        console.error(err);
        alert('عدم موفقیت در دریافت محصولات.');
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // حذف محصول
  const handleDelete = (id) => {
    const token = localStorage.getItem('token');

    if (!window.confirm('آیا مطمئن هستید که می‌خواهید حذف کنید؟')) return;

    fetch(`http://localhost:8000/api/products/${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to delete product');
        setProducts(products.filter(p => p.id !== id));
      })
      .catch(err => {
        console.error(err);
        alert('خطا در حذف محصول.');
      });
  };

  // باز کردن فرم ویرایش
  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  // بستن فرم ویرایش
  const closeEditForm = () => {
    setEditingProduct(null);
  };

  // به‌روزرسانی لیست بعد از ویرایش موفق
  const updateProduct = (updatedProduct) => {
    setProducts(products.map(p => (p.id === updatedProduct.id ? updatedProduct : p)));
    closeEditForm();
  };

  return (
    <div className="my-products-page">
      <h2>محصولات من</h2>
      {products.length === 0 && <p>محصولی یافت نشد.</p>}
      <div className="products-list">
        {products.map(product => (
          <div key={product.id} className="product-item">
            {product.image && (
              <img src={product.image} alt={product.title} />
            )}
            <h3>{product.title}</h3>
            <p>قیمت: {product.price.toLocaleString()} تومان</p>
            <p>تماس: {product.contact}</p>
            <button onClick={() => handleEdit(product)}>ویرایش</button>
            <button onClick={() => handleDelete(product.id)}>حذف</button>
          </div>
        ))}
      </div>

      {/* فرم ویرایش */}
      {editingProduct && (
        <EditProductForm
          product={editingProduct}
          onClose={closeEditForm}
          onUpdate={updateProduct}
        />
      )}
    </div>
  );
};

export default MyProducts;
