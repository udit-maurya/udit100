import { useState } from "react";
import "../App.css";

function Login({ onLogin, onSwitchToRegister }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* ✅ Empty check */
    if (!email.trim() || !password.trim()) {
      alert("Please enter email and password");
      return;
    }

    /* ✅ Password rule */
    const numbersCount = (password.match(/\d/g) || []).length;

    if (numbersCount < 4) {
      alert("Password must contain at least 4 numbers 🔢");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        onLogin();    
      } else {
        alert(data.message || "Login failed ❌");
      }

    } catch (error) {
      alert("Server not responding 💥");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Welcome Back 👋</h1>
        <p className="subtitle">Login to your workspace</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* ✅ SWITCH TO REGISTER 🔥 */}
        <p className="footer-text">
          Don't have an account?{" "}
          <span onClick={onSwitchToRegister}>
            Register 🚀
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;