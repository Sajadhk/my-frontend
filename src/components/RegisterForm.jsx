import { useState } from "react";
import axios from "axios";
import "./RegisterForm.css";

export default function RegisterForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState(null); // پیام موفقیت یا خطا

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/auth/register/", form);
      setMessage({ type: "success", text: response.data.message });
      setForm({ username: "", email: "", password: "" });
    } catch (error) {
      let errorText =
        error.response?.data?.error || // اگر یک پیام `error` مستقیم داریم
        Object.values(error.response?.data || {}).join(" - ") || // اگر چند خطای مختلف داشتیم
        "خطایی در ثبت‌نام رخ داده است.";
      setMessage({ type: "error", text: errorText });
      console.error("Registration error:", error.response?.data);
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>فرم ثبت‌نام</h2>

      {message && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <input
        name="username"
        value={form.username}
        onChange={handleChange}
        placeholder="نام کاربری"
        required
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="ایمیل"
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
      <button type="submit">ثبت‌نام</button>
    </form>
  );
}
