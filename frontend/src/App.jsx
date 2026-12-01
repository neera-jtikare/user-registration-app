import { useState } from "react";
import axios from "axios";
import "./App.css";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    setMsg("");
    setForm({ name: "", email: "", password: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin ? `${API}/api/login` : `${API}/api/register`;

    try {
      const res = await axios.post(url, form);
      setMsg(res.data.message);
      setIsError(false);
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
      setIsError(true);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>

        {msg && <p className={isError ? "msg error" : "msg success"}>{msg}</p>}

        <p className="switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={switchMode}>
            {isLogin ? "Create account" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default App;
