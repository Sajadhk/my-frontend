import React, { useState } from "react";
import axios from "axios";
import AddProductForm from "../components/AddProductForm";

const API_URL = "http://localhost:8000/api/products/";


const AddProduct = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

const handleAddProduct = async (formData) => {
  setError("");
  setSuccess("");
  try {
    const response = await axios.post(API_URL, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    // فرض بر اینه که سرور پیامی مثل response.data.message برمی‌گردونه
    setSuccess(response.data.message || "محصول با موفقیت ثبت شد!");
  } catch (err) {
    console.error(err);
    setError("خطا در ثبت محصول: " + (err.response?.data?.message || err.message));
  }
};

  return (
    <div style={styles.container}>
      <AddProductForm onSubmit={handleAddProduct} />
      {error && <p style={styles.error}>{error}</p>}
      {success && <p style={styles.success}>{success}</p>}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#fafafa",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    fontFamily: "'Tahoma', sans-serif",
    direction: "rtl",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  success: {
    color: "green",
    marginTop: "10px",
  },
};

export default AddProduct;
