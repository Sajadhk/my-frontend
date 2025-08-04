import React, { useState } from 'react';
import './AddProductForm.css';

const AddProductForm = ({ onSubmit }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [contact, setContact] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !image || !contact) {
      alert('لطفاً همه فیلدها را پر کنید.');
      return;
    }
    const formData = new FormData();
    formData.append('title', title);
    formData.append('price', price);
    formData.append('image', image);
    formData.append('contact', contact);
    onSubmit(formData);
  };

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <h2>افزودن محصول</h2>

      <label>نام محصول:</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="مثلاً: دوچرخه"
      />

      <label>قیمت (تومان):</label>
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="مثلاً: ۵۰۰۰۰۰"
      />

      <label>تصویر محصول:</label>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      <label>شماره تماس:</label>
      <input
        type="tel"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="مثلاً: 09123456789"
      />

      <button type="submit">ارسال محصول</button>
    </form>
  );
};

export default AddProductForm;
