import { useState } from "react";
import axios from "axios";

function Signup({ onSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8080/api/auth/signup",
        { email, password }
      );

      alert(res.data);

      if (res.data === "User registered successfully!") {
        onSignup(); // go to login
      }

    } catch (error) {
      alert("Server error");
      console.error(error);
    }
  };

  return (
    <div className="card">
      <h2>Signup</h2>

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

      <button className="primary" onClick={handleSignup}>
        Signup
      </button>
    </div>
  );
}

export default Signup;
