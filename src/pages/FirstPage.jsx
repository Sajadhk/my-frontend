import React from "react";
import FirstPageForm from "./FirstPageForm";

const FirstPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>شرکت نوآور نیکان</h1>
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
  },
  title: {
    fontSize: "3rem",
    marginBottom: "40px",
    color: "#2c3e50",
  },
};

export default FirstPage;
