import React, { useState } from 'react';

const EditProductForm = ({ product, onClose, onUpdate }) => {
  const [title, setTitle] = useState(product.title || '');
  const [price, setPrice] = useState(product.price || 0);
  const [contact, setContact] = useState(product.contact || '');
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('price', price);
    formData.append('contact', contact);
    if (image) {
      formData.append('image', image);
    }

    fetch(`http://localhost:8000/api/products/${product.id}/`, {
      method: 'PUT',
      body: formData,
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        // مهم: نباید Content-Type را برای FormData دستی بنویسیم
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('خطا در بروزرسانی محصول');
        return res.json();
      })
      .then(updatedProduct => {
        onUpdate(updatedProduct);
        alert('محصول با موفقیت بروزرسانی شد.');
        setImage(null);  // پاک کردن عکس انتخاب‌شده
      })
      .catch(err => {
        console.error(err);
        alert(err.message || 'خطا در بروزرسانی');
      });
  };

  return (
    <div className="edit-product-form-backdrop" style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <form onSubmit={handleSubmit} encType="multipart/form-data"
        style={{
          backgroundColor: 'white',
          padding: 20,
          borderRadius: 12,
          width: '320px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        }}
      >
        <h3 style={{ textAlign: 'center', marginBottom: 16 }}>ویرایش محصول</h3>

        <label>
          عنوان:
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </label>

        <label>
          قیمت:
          <input
            type="number"
            value={price}
            onChange={e => setPrice(Number(e.target.value))}
            required
            min="0"
          />
        </label>

        <label>
          تماس:
          <input
            type="text"
            value={contact}
            onChange={e => setContact(e.target.value)}
            required
          />
        </label>

        <label>
          تصویر جدید:
          <input
            type="file"
            onChange={e => setImage(e.target.files[0])}
            accept="image/*"
          />
        </label>

        <div style={{
          marginTop: 16,
          display: 'flex',
          justifyContent: 'space-between',
        }}>
          <button type="submit" style={{
            backgroundColor: '#4caf50',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
          }}>
            ذخیره
          </button>
          <button type="button" onClick={onClose} style={{
            backgroundColor: '#f44336',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
          }}>
            لغو
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProductForm;
