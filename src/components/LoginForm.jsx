import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./LoginForm.css";

export default function LoginForm() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/auth/login/", form);
      alert("ورود موفق!");

      if (response.data.access) {
        localStorage.setItem("accessToken", response.data.access);
      }
      if (response.data.refresh) {
        localStorage.setItem("refreshToken", response.data.refresh);
      }

      navigate("/MyProducts");
    } catch (error) {
      if (error.response && error.response.data) {
        alert(error.response.data.error || error.response.data.detail || "نام کاربری یا رمز عبور اشتباه است.");
      } else {
        alert("خطا در ورود به سیستم");
      }
      console.error(error);
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>فرم ورود</h2>
      <input
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="نام کاربری"
        required
      />
      <input
        name="password"
        type="password"
        value={form.password}
        onChange={handleChange}
        placeholder="رمز عبور"
        required
      />
      <button type="submit">ورود</button>
    </form>
  );
}
