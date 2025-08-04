import { useState } from "react";
import axios from "axios";

export default function RegisterForm() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/register/", form);
      setMessage({ type: "success", text: response.data.message });
      setForm({ username: "", email: "", password: "" }); // پاک کردن فرم بعد از موفقیت
    } catch (error) {
      const errorText =
        error.response?.data?.error || "خطایی در ثبت‌نام رخ داده است.";
      setMessage({ type: "error", text: errorText });
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>فرم ثبت‌نام</h2>

      {message && (
        <div
          style={{
            backgroundColor: message.type === "error" ? "#fdd" : "#dfd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            color: message.type === "error" ? "#900" : "#060",
          }}
        >
          {message.text}
        </div>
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
