import { useState } from "react";
import "../App.css";

function Register({ onSwitchToLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      alert("Fill all fields");
      return;
    }

    const numbersCount = (password.match(/\d/g) || []).length;

    if (numbersCount < 4) {
      alert("Password must contain at least 4 numbers 🔢");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        alert("Registration Successful 😎🔥");
        onSwitchToLogin();
      } else {
        alert(data.message);
      }

    } catch {
      alert("Server Error 💥");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>Create Account 🚀</h1>
        <p className="subtitle">Register new workspace</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Register</button>

        </form>

        <p className="footer-text">
          Already have account?{" "}
          <span onClick={onSwitchToLogin}>Login</span>
        </p>

      </div>
    </div>
  );
}

export default Register;