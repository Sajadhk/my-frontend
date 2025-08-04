import React from "react";
import FirstPageForm from "./FirstPageForm";

const FirstPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>شرکت نوآور نیکان</h1>
      <p style={styles.subtitle}> محصولات خود را به راحتی و در کسری از ثانیه بفروشید</p>
	  <p1 style={styles.subtitle}> شعار ما بهترین فروش ها</p1>
      <FirstPageForm />
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    direction: "rtl",
    fontFamily: "'Tahoma', sans-serif",
    color: "#333",
    padding: "0 20px",
    textAlign: "center",
  },
  title: {
    fontSize: "3rem",
    marginBottom: "10px",
    color: "#2c3e50",
  },
  subtitle: {
    fontSize: "1.3rem",
    marginBottom: "40px",
    color: "#555",
    maxWidth: "600px",
    lineHeight: "1.5",
  },
};

export default FirstPage;
