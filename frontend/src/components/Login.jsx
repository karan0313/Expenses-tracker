import { useState } from "react";
import axios from "axios";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/login",
        { email, password }
      );

      if (res.data === "Login successful!") {
        alert("Login Successful ✅");

        // Save email in localStorage (we use this instead of token)
        localStorage.setItem("userEmail", email);

        onLogin(); // open dashboard
      } else {
        alert(res.data); // Invalid email or password
      }

    } catch (error) {
      alert("Server error ❌");
      console.error(error);
    }
  };

  return (
    <div className="login-card">
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <button className="primary" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;
